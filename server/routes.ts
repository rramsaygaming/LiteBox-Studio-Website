import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  isAuthenticated,
  requireRole,
  getAllAdminUsers,
  createAdminUser,
  updateAdminUserRole,
  deleteAdminUser,
  getAdminCount,
  AuthenticatedRequest,
} from "./auth";
import {
  insertLeadSchema,
  insertContactSchema,
  insertCaseStudySchema,
  insertTestimonialSchema,
  insertSiteContentSchema,
  insertEmailTemplateSchema,
  insertAnalyticsEventSchema,
  insertFaqSchema,
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // ============================================
  // PUBLIC ROUTES
  // ============================================

  // Create lead (from contact form)
  app.post("/api/leads", async (req, res) => {
    try {
      const data = insertLeadSchema.parse(req.body);
      const lead = await storage.createLead(data);
      res.status(201).json(lead);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        console.error("Error creating lead:", error);
        res.status(500).json({ message: "Failed to create lead" });
      }
    }
  });

  // Get published case studies
  app.get("/api/public/case-studies", async (req, res) => {
    try {
      const studies = await storage.getPublishedCaseStudies();
      res.json(studies);
    } catch (error) {
      console.error("Error fetching case studies:", error);
      res.status(500).json({ message: "Failed to fetch case studies" });
    }
  });

  // Get published testimonials
  app.get("/api/public/testimonials", async (req, res) => {
    try {
      const testimonials = await storage.getPublishedTestimonials();
      res.json(testimonials);
    } catch (error) {
      console.error("Error fetching testimonials:", error);
      res.status(500).json({ message: "Failed to fetch testimonials" });
    }
  });

  // Get published FAQs
  app.get("/api/public/faqs", async (req, res) => {
    try {
      const faqs = await storage.getPublishedFaqs();
      res.json(faqs);
    } catch (error) {
      console.error("Error fetching FAQs:", error);
      res.status(500).json({ message: "Failed to fetch FAQs" });
    }
  });

  // Track analytics event
  app.post("/api/analytics/track", async (req, res) => {
    try {
      const data = insertAnalyticsEventSchema.parse(req.body);
      const event = await storage.trackEvent(data);
      res.status(201).json(event);
    } catch (error) {
      console.error("Error tracking event:", error);
      res.status(500).json({ message: "Failed to track event" });
    }
  });

  // ============================================
  // PROTECTED ADMIN ROUTES
  // ============================================

  // ----- LEADS ----- (accessible by all admin roles)
  app.get("/api/leads", isAuthenticated, requireRole("admin", "manager", "staff"), async (req, res) => {
    try {
      const leads = await storage.getLeads();
      res.json(leads);
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({ message: "Failed to fetch leads" });
    }
  });

  app.get("/api/leads/:id", isAuthenticated, requireRole("admin", "manager", "staff"), async (req, res) => {
    try {
      const lead = await storage.getLead(req.params.id);
      if (!lead) {
        return res.status(404).json({ message: "Lead not found" });
      }
      res.json(lead);
    } catch (error) {
      console.error("Error fetching lead:", error);
      res.status(500).json({ message: "Failed to fetch lead" });
    }
  });

  app.patch("/api/leads/:id", isAuthenticated, requireRole("admin", "manager", "staff"), async (req, res) => {
    try {
      // Whitelist allowed fields to prevent overwriting protected columns
      const allowedFields = [
        "stage",
        "notes",
        "assignedTo",
      ];
      const updateData: Record<string, any> = {};
      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          updateData[field] = req.body[field];
        }
      }

      const lead = await storage.updateLead(req.params.id, updateData);
      if (!lead) {
        return res.status(404).json({ message: "Lead not found" });
      }
      res.json(lead);
    } catch (error) {
      console.error("Error updating lead:", error);
      res.status(500).json({ message: "Failed to update lead" });
    }
  });

  app.delete("/api/leads/:id", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      await storage.deleteLead(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting lead:", error);
      res.status(500).json({ message: "Failed to delete lead" });
    }
  });

  // ----- CONTACTS ----- (manager+ only)
  app.get("/api/contacts", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      res.status(500).json({ message: "Failed to fetch contacts" });
    }
  });

  app.post("/api/contacts", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const data = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(data);
      res.status(201).json(contact);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        console.error("Error creating contact:", error);
        res.status(500).json({ message: "Failed to create contact" });
      }
    }
  });

  app.patch("/api/contacts/:id", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      // Whitelist allowed fields
      const allowedFields = [
        "name",
        "email",
        "phone",
        "company",
        "title",
        "notes",
        "tags",
      ];
      const updateData: Record<string, any> = {};
      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          updateData[field] = req.body[field];
        }
      }

      const contact = await storage.updateContact(req.params.id, updateData);
      if (!contact) {
        return res.status(404).json({ message: "Contact not found" });
      }
      res.json(contact);
    } catch (error) {
      console.error("Error updating contact:", error);
      res.status(500).json({ message: "Failed to update contact" });
    }
  });

  app.delete("/api/contacts/:id", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      await storage.deleteContact(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting contact:", error);
      res.status(500).json({ message: "Failed to delete contact" });
    }
  });

  // ----- CASE STUDIES ----- (manager+ only)
  app.get("/api/case-studies", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const studies = await storage.getCaseStudies();
      res.json(studies);
    } catch (error) {
      console.error("Error fetching case studies:", error);
      res.status(500).json({ message: "Failed to fetch case studies" });
    }
  });

  app.post("/api/case-studies", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const data = insertCaseStudySchema.parse(req.body);
      const study = await storage.createCaseStudy(data);
      res.status(201).json(study);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        console.error("Error creating case study:", error);
        res.status(500).json({ message: "Failed to create case study" });
      }
    }
  });

  app.patch("/api/case-studies/:id", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      // Whitelist allowed fields
      const allowedFields = [
        "title",
        "client",
        "category",
        "description",
        "challenge",
        "solution",
        "results",
        "imageUrl",
        "videoUrl",
        "featured",
        "published",
      ];
      const updateData: Record<string, any> = {};
      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          updateData[field] = req.body[field];
        }
      }

      const study = await storage.updateCaseStudy(req.params.id, updateData);
      if (!study) {
        return res.status(404).json({ message: "Case study not found" });
      }
      res.json(study);
    } catch (error) {
      console.error("Error updating case study:", error);
      res.status(500).json({ message: "Failed to update case study" });
    }
  });

  app.delete("/api/case-studies/:id", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      await storage.deleteCaseStudy(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting case study:", error);
      res.status(500).json({ message: "Failed to delete case study" });
    }
  });

  // ----- TESTIMONIALS ----- (manager+ only)
  app.get("/api/testimonials", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const testimonials = await storage.getTestimonials();
      res.json(testimonials);
    } catch (error) {
      console.error("Error fetching testimonials:", error);
      res.status(500).json({ message: "Failed to fetch testimonials" });
    }
  });

  app.post("/api/testimonials", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const data = insertTestimonialSchema.parse(req.body);
      const testimonial = await storage.createTestimonial(data);
      res.status(201).json(testimonial);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        console.error("Error creating testimonial:", error);
        res.status(500).json({ message: "Failed to create testimonial" });
      }
    }
  });

  app.patch("/api/testimonials/:id", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      // Whitelist allowed fields
      const allowedFields = [
        "name",
        "title",
        "company",
        "quote",
        "imageUrl",
        "featured",
        "published",
      ];
      const updateData: Record<string, any> = {};
      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          updateData[field] = req.body[field];
        }
      }

      const testimonial = await storage.updateTestimonial(req.params.id, updateData);
      if (!testimonial) {
        return res.status(404).json({ message: "Testimonial not found" });
      }
      res.json(testimonial);
    } catch (error) {
      console.error("Error updating testimonial:", error);
      res.status(500).json({ message: "Failed to update testimonial" });
    }
  });

  app.delete("/api/testimonials/:id", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      await storage.deleteTestimonial(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting testimonial:", error);
      res.status(500).json({ message: "Failed to delete testimonial" });
    }
  });

  // ----- SITE CONTENT ----- (manager+ only)
  app.get("/api/site-content", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const content = await storage.getAllSiteContent();
      res.json(content);
    } catch (error) {
      console.error("Error fetching site content:", error);
      res.status(500).json({ message: "Failed to fetch site content" });
    }
  });

  app.get("/api/site-content/:section", async (req, res) => {
    try {
      const content = await storage.getSiteContent(req.params.section);
      if (!content) {
        return res.status(404).json({ message: "Content not found" });
      }
      res.json(content);
    } catch (error) {
      console.error("Error fetching site content:", error);
      res.status(500).json({ message: "Failed to fetch site content" });
    }
  });

  app.put("/api/site-content", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const data = insertSiteContentSchema.parse(req.body);
      const content = await storage.upsertSiteContent(data);
      res.json(content);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        console.error("Error updating site content:", error);
        res.status(500).json({ message: "Failed to update site content" });
      }
    }
  });

  // ----- EMAIL TEMPLATES ----- (admin only)
  app.get("/api/email-templates", isAuthenticated, requireRole("admin"), async (req, res) => {
    try {
      const templates = await storage.getEmailTemplates();
      res.json(templates);
    } catch (error) {
      console.error("Error fetching email templates:", error);
      res.status(500).json({ message: "Failed to fetch email templates" });
    }
  });

  app.post("/api/email-templates", isAuthenticated, requireRole("admin"), async (req, res) => {
    try {
      const data = insertEmailTemplateSchema.parse(req.body);
      const template = await storage.createEmailTemplate(data);
      res.status(201).json(template);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        console.error("Error creating email template:", error);
        res.status(500).json({ message: "Failed to create email template" });
      }
    }
  });

  app.patch("/api/email-templates/:id", isAuthenticated, requireRole("admin"), async (req, res) => {
    try {
      // Whitelist allowed fields
      const allowedFields = [
        "name",
        "subject",
        "body",
        "category",
        "active",
      ];
      const updateData: Record<string, any> = {};
      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          updateData[field] = req.body[field];
        }
      }

      const template = await storage.updateEmailTemplate(req.params.id, updateData);
      if (!template) {
        return res.status(404).json({ message: "Email template not found" });
      }
      res.json(template);
    } catch (error) {
      console.error("Error updating email template:", error);
      res.status(500).json({ message: "Failed to update email template" });
    }
  });

  app.delete("/api/email-templates/:id", isAuthenticated, requireRole("admin"), async (req, res) => {
    try {
      await storage.deleteEmailTemplate(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting email template:", error);
      res.status(500).json({ message: "Failed to delete email template" });
    }
  });

  // ----- FAQs ----- (manager+ only)
  app.get("/api/faqs", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const faqs = await storage.getFaqs();
      res.json(faqs);
    } catch (error) {
      console.error("Error fetching FAQs:", error);
      res.status(500).json({ message: "Failed to fetch FAQs" });
    }
  });

  app.post("/api/faqs", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const data = insertFaqSchema.parse(req.body);
      const faq = await storage.createFaq(data);
      res.status(201).json(faq);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        console.error("Error creating FAQ:", error);
        res.status(500).json({ message: "Failed to create FAQ" });
      }
    }
  });

  app.patch("/api/faqs/:id", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      // Whitelist allowed fields
      const allowedFields = [
        "question",
        "answer",
        "category",
        "order",
        "published",
      ];
      const updateData: Record<string, any> = {};
      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          updateData[field] = req.body[field];
        }
      }

      const faq = await storage.updateFaq(req.params.id, updateData);
      if (!faq) {
        return res.status(404).json({ message: "FAQ not found" });
      }
      res.json(faq);
    } catch (error) {
      console.error("Error updating FAQ:", error);
      res.status(500).json({ message: "Failed to update FAQ" });
    }
  });

  app.delete("/api/faqs/:id", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      await storage.deleteFaq(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting FAQ:", error);
      res.status(500).json({ message: "Failed to delete FAQ" });
    }
  });

  // ----- ANALYTICS ----- (manager+ only)
  app.get("/api/analytics/events", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const days = req.query.days ? parseInt(req.query.days as string) : 30;
      const events = await storage.getAnalyticsEvents(days);
      res.json(events);
    } catch (error) {
      console.error("Error fetching analytics:", error);
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  // ----- ADMIN USER MANAGEMENT ----- (admin only)
  app.get("/api/admin/users", isAuthenticated, requireRole("admin"), async (req, res) => {
    try {
      const users = await getAllAdminUsers();
      res.json(users.map(u => ({
        id: u.id,
        email: u.email,
        name: u.name,
        role: u.role,
        createdAt: u.createdAt,
      })));
    } catch (error) {
      console.error("Error fetching admin users:", error);
      res.status(500).json({ message: "Failed to fetch admin users" });
    }
  });

  app.post("/api/admin/users", isAuthenticated, requireRole("admin"), async (req: AuthenticatedRequest, res) => {
    try {
      const { email, password, name, role } = req.body;

      if (!email || !password || !name) {
        return res.status(400).json({ message: "Email, password, and name are required" });
      }

      if (password.length < 8) {
        return res.status(400).json({ message: "Password must be at least 8 characters" });
      }

      const user = await createAdminUser(email, password, name, role || "staff");
      res.status(201).json({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        createdAt: user.createdAt,
      });
    } catch (error: any) {
      if (error.code === "23505") {
        return res.status(400).json({ message: "Email already in use" });
      }
      console.error("Error creating admin user:", error);
      res.status(500).json({ message: "Failed to create admin user" });
    }
  });

  app.patch("/api/admin/users/:id", isAuthenticated, requireRole("admin"), async (req: AuthenticatedRequest, res) => {
    try {
      const { role } = req.body;
      if (!role || !["admin", "manager", "staff"].includes(role)) {
        return res.status(400).json({ message: "Valid role is required" });
      }

      if (req.adminUser?.id === req.params.id && role !== "admin") {
        const adminCount = await getAdminCount();
        if (adminCount <= 1) {
          return res.status(400).json({ message: "Cannot demote the last admin" });
        }
      }

      const user = await updateAdminUserRole(req.params.id, role);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        createdAt: user.createdAt,
      });
    } catch (error) {
      console.error("Error updating admin user:", error);
      res.status(500).json({ message: "Failed to update admin user" });
    }
  });

  app.delete("/api/admin/users/:id", isAuthenticated, requireRole("admin"), async (req: AuthenticatedRequest, res) => {
    try {
      if (req.adminUser?.id === req.params.id) {
        return res.status(400).json({ message: "Cannot delete your own account" });
      }

      await deleteAdminUser(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting admin user:", error);
      res.status(500).json({ message: "Failed to delete admin user" });
    }
  });

  return httpServer;
}
