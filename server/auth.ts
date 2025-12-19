import { Request, Response, NextFunction, Express } from "express";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "./db";
import { adminUsers, AdminUser, AdminRole } from "@shared/schema";
import { pool } from "./db";

declare module "express-session" {
  interface SessionData {
    adminUserId?: string;
  }
}

export interface AuthenticatedRequest extends Request {
  adminUser?: AdminUser;
}

const PostgresStore = connectPgSimple(session);

export function setupAuth(app: Express) {
  const store = new PostgresStore({
    pool,
    tableName: "admin_sessions",
    createTableIfMissing: true,
    errorLog: () => {},
  });

  const sessionSettings: session.SessionOptions = {
    secret: process.env.SESSION_SECRET || "litebox-admin-secret-key-change-in-production",
    resave: false,
    saveUninitialized: false,
    store,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      sameSite: "lax",
    },
  };

  app.set("trust proxy", 1);
  app.use(session(sessionSettings));
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function getAdminUserById(id: string): Promise<AdminUser | undefined> {
  const [user] = await db.select().from(adminUsers).where(eq(adminUsers.id, id));
  return user;
}

export async function getAdminUserByEmail(email: string): Promise<AdminUser | undefined> {
  const [user] = await db.select().from(adminUsers).where(eq(adminUsers.email, email.toLowerCase()));
  return user;
}

export async function getAllAdminUsers(): Promise<AdminUser[]> {
  return db.select().from(adminUsers);
}

export async function createAdminUser(
  email: string,
  password: string,
  name: string,
  role: AdminRole = "staff"
): Promise<AdminUser> {
  const passwordHash = await hashPassword(password);
  const [user] = await db
    .insert(adminUsers)
    .values({
      email: email.toLowerCase(),
      passwordHash,
      name,
      role,
    })
    .returning();
  return user;
}

export async function updateAdminUserRole(id: string, role: AdminRole): Promise<AdminUser | undefined> {
  const [user] = await db
    .update(adminUsers)
    .set({ role })
    .where(eq(adminUsers.id, id))
    .returning();
  return user;
}

export async function deleteAdminUser(id: string): Promise<void> {
  await db.delete(adminUsers).where(eq(adminUsers.id, id));
}

export async function getAdminCount(): Promise<number> {
  const admins = await db.select().from(adminUsers).where(eq(adminUsers.role, "admin"));
  return admins.length;
}

export async function hasAnyAdminUsers(): Promise<boolean> {
  const users = await db.select().from(adminUsers).limit(1);
  return users.length > 0;
}

export function isAuthenticated(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  if (!req.session.adminUserId) {
    return res.status(401).json({ message: "Not authenticated" });
  }
  next();
}

export function requireRole(...allowedRoles: AdminRole[]) {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.session.adminUserId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const user = await getAdminUserById(req.session.adminUserId);
    if (!user) {
      req.session.destroy(() => {});
      return res.status(401).json({ message: "User not found" });
    }

    if (!allowedRoles.includes(user.role as AdminRole)) {
      return res.status(403).json({ message: "Insufficient permissions" });
    }

    req.adminUser = user;
    next();
  };
}

export function setupAuthRoutes(app: Express) {
  app.get("/api/admin/auth/session", async (req: AuthenticatedRequest, res) => {
    if (!req.session.adminUserId) {
      return res.json({ user: null });
    }

    const user = await getAdminUserById(req.session.adminUserId);
    if (!user) {
      req.session.destroy(() => {});
      return res.json({ user: null });
    }

    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  });

  app.post("/api/admin/auth/login", async (req: AuthenticatedRequest, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await getAdminUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    req.session.adminUserId = user.id;
    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  });

  app.post("/api/admin/auth/logout", (req: AuthenticatedRequest, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to logout" });
      }
      res.clearCookie("connect.sid");
      res.json({ success: true });
    });
  });

  app.get("/api/admin/auth/setup-required", async (req, res) => {
    const hasUsers = await hasAnyAdminUsers();
    res.json({ setupRequired: !hasUsers });
  });

  app.post("/api/admin/auth/setup", async (req: AuthenticatedRequest, res) => {
    const hasUsers = await hasAnyAdminUsers();
    if (hasUsers) {
      return res.status(400).json({ message: "Setup already completed" });
    }

    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ message: "Email, password, and name are required" });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters" });
    }

    try {
      const user = await createAdminUser(email, password, name, "admin");
      req.session.adminUserId = user.id;
      res.json({
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      });
    } catch (error: any) {
      if (error.code === "23505") {
        return res.status(400).json({ message: "Email already in use" });
      }
      throw error;
    }
  });
}
