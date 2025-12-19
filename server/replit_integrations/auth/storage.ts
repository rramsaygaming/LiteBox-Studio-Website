import { users, type User, type UpsertUser } from "@shared/models/auth";
import { adminUsers } from "@shared/schema";
import { db } from "../../db";
import { eq } from "drizzle-orm";

type AdminRole = "admin" | "manager" | "staff";

export interface AdminUser {
  id: string;
  userId: string;
  role: AdminRole;
  createdAt: Date | null;
}

export interface IAuthStorage {
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  getAdminUser(userId: string): Promise<AdminUser | undefined>;
  getAllAdminUsers(): Promise<(AdminUser & { user?: User })[]>;
  createAdminUser(userId: string, role: AdminRole): Promise<AdminUser>;
  updateAdminUserRole(userId: string, role: AdminRole): Promise<AdminUser | undefined>;
  deleteAdminUser(userId: string): Promise<void>;
  seedMasterAdmin(masterAdminId: string): Promise<void>;
}

class AuthStorage implements IAuthStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getAdminUser(userId: string): Promise<AdminUser | undefined> {
    const [admin] = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.userId, userId));
    return admin as AdminUser | undefined;
  }

  async getAllAdminUsers(): Promise<(AdminUser & { user?: { id: string; email: string | null; firstName: string | null; lastName: string | null } })[]> {
    const admins = await db.select().from(adminUsers);
    const result: (AdminUser & { user?: { id: string; email: string | null; firstName: string | null; lastName: string | null } })[] = [];
    
    for (const admin of admins) {
      const user = await this.getUser(admin.userId);
      if (user) {
        result.push({
          ...admin as AdminUser,
          user: {
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
          }
        });
      } else {
        result.push({ ...admin as AdminUser });
      }
    }
    
    return result;
  }

  async createAdminUser(userId: string, role: AdminRole): Promise<AdminUser> {
    const [admin] = await db
      .insert(adminUsers)
      .values({ userId, role })
      .returning();
    return admin as AdminUser;
  }

  async updateAdminUserRole(userId: string, role: AdminRole): Promise<AdminUser | undefined> {
    const [admin] = await db
      .update(adminUsers)
      .set({ role })
      .where(eq(adminUsers.userId, userId))
      .returning();
    return admin as AdminUser | undefined;
  }

  async deleteAdminUser(userId: string): Promise<void> {
    await db.delete(adminUsers).where(eq(adminUsers.userId, userId));
  }

  async seedMasterAdmin(masterAdminId: string): Promise<void> {
    if (!masterAdminId) return;
    
    const existing = await this.getAdminUser(masterAdminId);
    if (!existing) {
      console.log(`Seeding master admin with Replit ID: ${masterAdminId}`);
      await db
        .insert(adminUsers)
        .values({ userId: masterAdminId, role: "admin" })
        .onConflictDoNothing();
    }
  }
}

export const authStorage = new AuthStorage();
