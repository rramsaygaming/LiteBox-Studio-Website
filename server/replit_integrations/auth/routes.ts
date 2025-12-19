import type { Express, RequestHandler } from "express";
import { authStorage } from "./storage";
import { isAuthenticated } from "./replitAuth";
import { z } from "zod";

type AdminRole = "admin" | "manager" | "staff";

export function registerAuthRoutes(app: Express): void {
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await authStorage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  app.get("/api/auth/session", async (req: any, res) => {
    try {
      if (!req.isAuthenticated() || !req.user?.claims?.sub) {
        return res.status(401).json({ user: null, adminRole: null });
      }

      const userId = req.user.claims.sub;
      const user = await authStorage.getUser(userId);
      const adminUser = await authStorage.getAdminUser(userId);

      res.json({
        user,
        adminRole: adminUser?.role ?? null,
      });
    } catch (error) {
      console.error("Error fetching session:", error);
      res.status(500).json({ message: "Failed to fetch session" });
    }
  });

  app.get("/api/admin/users", isAuthenticated, requireRole("admin"), async (req, res) => {
    try {
      const admins = await authStorage.getAllAdminUsers();
      res.json(admins);
    } catch (error) {
      console.error("Error fetching admin users:", error);
      res.status(500).json({ message: "Failed to fetch admin users" });
    }
  });

  const createAdminSchema = z.object({
    userId: z.string().min(1),
    role: z.enum(["admin", "manager", "staff"]),
  });

  app.post("/api/admin/users", isAuthenticated, requireRole("admin"), async (req, res) => {
    try {
      const { userId, role } = createAdminSchema.parse(req.body);
      
      const existing = await authStorage.getAdminUser(userId);
      if (existing) {
        return res.status(400).json({ message: "User already has admin access" });
      }

      const admin = await authStorage.createAdminUser(userId, role);
      res.status(201).json(admin);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        console.error("Error creating admin user:", error);
        res.status(500).json({ message: "Failed to create admin user" });
      }
    }
  });

  const updateRoleSchema = z.object({
    role: z.enum(["admin", "manager", "staff"]),
  });

  app.patch("/api/admin/users/:userId", isAuthenticated, requireRole("admin"), async (req: any, res) => {
    try {
      const { userId } = req.params;
      const { role } = updateRoleSchema.parse(req.body);
      
      const currentUserId = req.user.claims.sub;
      if (userId === currentUserId) {
        return res.status(400).json({ message: "Cannot modify your own role" });
      }

      const admin = await authStorage.updateAdminUserRole(userId, role);
      if (!admin) {
        return res.status(404).json({ message: "Admin user not found" });
      }

      res.json(admin);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        console.error("Error updating admin user:", error);
        res.status(500).json({ message: "Failed to update admin user" });
      }
    }
  });

  app.delete("/api/admin/users/:userId", isAuthenticated, requireRole("admin"), async (req: any, res) => {
    try {
      const { userId } = req.params;
      
      const currentUserId = req.user.claims.sub;
      if (userId === currentUserId) {
        return res.status(400).json({ message: "Cannot remove your own admin access" });
      }

      await authStorage.deleteAdminUser(userId);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting admin user:", error);
      res.status(500).json({ message: "Failed to delete admin user" });
    }
  });
}

export function requireRole(...roles: AdminRole[]): RequestHandler {
  return async (req: any, res, next) => {
    try {
      if (!req.user?.claims?.sub) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const adminUser = await authStorage.getAdminUser(req.user.claims.sub);
      if (!adminUser || !roles.includes(adminUser.role as AdminRole)) {
        return res.status(403).json({ message: "Forbidden" });
      }

      next();
    } catch (error) {
      console.error("Error checking role:", error);
      res.status(500).json({ message: "Failed to verify permissions" });
    }
  };
}
