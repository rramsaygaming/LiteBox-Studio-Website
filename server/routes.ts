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
      const filters: any = {};
      if (req.query.stage) filters.stage = req.query.stage as string;
      if (req.query.score) filters.score = req.query.score as string;
      if (req.query.assignedTo) filters.assignedTo = req.query.assignedTo as string;
      if (req.query.source) filters.source = req.query.source as string;
      if (req.query.search) filters.search = req.query.search as string;
      if (req.query.overdue === 'true') filters.overdue = true;
      if (req.query.newToday === 'true') filters.newToday = true;
      
      const leads = await storage.getLeads(Object.keys(filters).length > 0 ? filters : undefined);
      res.json(leads);
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({ message: "Failed to fetch leads" });
    }
  });
  
  // Get leads grouped by pipeline stage for Kanban view
  app.get("/api/leads/pipeline/grouped", isAuthenticated, requireRole("admin", "manager", "staff"), async (req, res) => {
    try {
      const grouped = await storage.getLeadsByStage();
      res.json(grouped);
    } catch (error) {
      console.error("Error fetching pipeline:", error);
      res.status(500).json({ message: "Failed to fetch pipeline" });
    }
  });
  
  // Get overdue leads
  app.get("/api/leads/filter/overdue", isAuthenticated, requireRole("admin", "manager", "staff"), async (req, res) => {
    try {
      const leads = await storage.getOverdueLeads();
      res.json(leads);
    } catch (error) {
      console.error("Error fetching overdue leads:", error);
      res.status(500).json({ message: "Failed to fetch overdue leads" });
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
  
  // Get lead activities/timeline
  app.get("/api/leads/:id/activities", isAuthenticated, requireRole("admin", "manager", "staff"), async (req, res) => {
    try {
      const activities = await storage.getLeadActivities(req.params.id);
      res.json(activities);
    } catch (error) {
      console.error("Error fetching lead activities:", error);
      res.status(500).json({ message: "Failed to fetch lead activities" });
    }
  });
  
  // Create lead activity (note, call, etc.)
  app.post("/api/leads/:id/activities", isAuthenticated, requireRole("admin", "manager", "staff"), async (req: AuthenticatedRequest, res) => {
    try {
      const { type, description } = req.body;
      if (!type || !description) {
        return res.status(400).json({ message: "Type and description are required" });
      }
      
      const activity = await storage.createLeadActivity({
        leadId: req.params.id,
        type,
        description,
        createdBy: req.adminUser?.name || req.adminUser?.email,
      });
      res.status(201).json(activity);
    } catch (error) {
      console.error("Error creating lead activity:", error);
      res.status(500).json({ message: "Failed to create lead activity" });
    }
  });

  app.patch("/api/leads/:id", isAuthenticated, requireRole("admin", "manager", "staff"), async (req: AuthenticatedRequest, res) => {
    try {
      // Whitelist allowed fields to prevent overwriting protected columns
      const allowedFields = [
        "stage",
        "notes",
        "assignedTo",
        "score",
        "nextAction",
        "nextActionAt",
        "boardOrder",
        "estimatedValue",
      ];
      const updateData: Record<string, any> = {};
      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          updateData[field] = req.body[field];
        }
      }

      // Get old lead for activity tracking
      const oldLead = await storage.getLead(req.params.id);
      
      const lead = await storage.updateLead(req.params.id, updateData);
      if (!lead) {
        return res.status(404).json({ message: "Lead not found" });
      }
      
      // Track stage changes as activities
      if (oldLead && updateData.stage && oldLead.stage !== updateData.stage) {
        await storage.createLeadActivity({
          leadId: req.params.id,
          type: "stage_change",
          description: `Stage changed from "${oldLead.stage}" to "${updateData.stage}"`,
          createdBy: req.adminUser?.name || req.adminUser?.email,
        });
      }
      
      // Track assignment changes
      if (oldLead && updateData.assignedTo && oldLead.assignedTo !== updateData.assignedTo) {
        await storage.createLeadActivity({
          leadId: req.params.id,
          type: "assignment",
          description: `Lead assigned to "${updateData.assignedTo}"`,
          createdBy: req.adminUser?.name || req.adminUser?.email,
        });
      }
      
      res.json(lead);
    } catch (error) {
      console.error("Error updating lead:", error);
      res.status(500).json({ message: "Failed to update lead" });
    }
  });
  
  // Bulk update leads
  app.patch("/api/leads/bulk/update", isAuthenticated, requireRole("admin", "manager"), async (req: AuthenticatedRequest, res) => {
    try {
      const { ids, updates } = req.body;
      if (!ids || !Array.isArray(ids) || ids.length === 0) {
        return res.status(400).json({ message: "Lead IDs array is required" });
      }
      
      const allowedFields = ["stage", "assignedTo", "score"];
      const updateData: Record<string, any> = {};
      for (const field of allowedFields) {
        if (updates[field] !== undefined) {
          updateData[field] = updates[field];
        }
      }
      
      const count = await storage.updateLeadsBulk(ids, updateData);
      res.json({ updated: count });
    } catch (error) {
      console.error("Error bulk updating leads:", error);
      res.status(500).json({ message: "Failed to bulk update leads" });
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
  
  // ----- DASHBOARD STATS ----- (all admin roles)
  app.get("/api/dashboard/stats", isAuthenticated, requireRole("admin", "manager", "staff"), async (req, res) => {
    try {
      const stats = await storage.getDashboardStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });
  
  // ----- CAMPAIGNS ----- (manager+ only)
  app.get("/api/campaigns", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const campaigns = await storage.getCampaigns();
      res.json(campaigns);
    } catch (error) {
      console.error("Error fetching campaigns:", error);
      res.status(500).json({ message: "Failed to fetch campaigns" });
    }
  });
  
  app.post("/api/campaigns", isAuthenticated, requireRole("admin", "manager"), async (req: AuthenticatedRequest, res) => {
    try {
      const { name, source, medium, campaign, content, term, targetUrl } = req.body;
      if (!name || !source || !medium || !campaign || !targetUrl) {
        return res.status(400).json({ message: "Name, source, medium, campaign, and target URL are required" });
      }
      
      const newCampaign = await storage.createCampaign({
        name,
        source,
        medium,
        campaign,
        content: content || null,
        term: term || null,
        targetUrl,
        createdBy: req.adminUser?.name || req.adminUser?.email || null,
      });
      res.status(201).json(newCampaign);
    } catch (error) {
      console.error("Error creating campaign:", error);
      res.status(500).json({ message: "Failed to create campaign" });
    }
  });
  
  app.patch("/api/campaigns/:id", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const campaign = await storage.updateCampaign(req.params.id, req.body);
      res.json(campaign);
    } catch (error) {
      console.error("Error updating campaign:", error);
      res.status(500).json({ message: "Failed to update campaign" });
    }
  });

  app.delete("/api/campaigns/:id", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      await storage.deleteCampaign(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting campaign:", error);
      res.status(500).json({ message: "Failed to delete campaign" });
    }
  });

  // AI content generation for campaigns
  app.post("/api/campaigns/generate-content", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const { name, source, medium, campaign } = req.body;
      
      const OpenAI = (await import("openai")).default;
      const openai = new OpenAI({
        apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
        baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
      });
      
      const prompt = `Generate marketing content for a UTM campaign with the following details:
- Campaign Name: ${name || "Marketing Campaign"}
- Source: ${source || "social media"}
- Medium: ${medium || "social"}
- Campaign Tag: ${campaign || "promo"}

The business is The LiteBox, a hospitality-driven creative environment in Hartford, CT offering:
1. Corporate Broadcast & Hybrid Events
2. Studio A — Brand Content & Production Days
3. Studio B — Kitchen + Bar Studio for Culinary & Hospitality Activations

Please provide:
1. A compelling 1-2 sentence campaign description
2. 3-5 relevant tags/keywords (comma-separated)

Respond in JSON format:
{
  "description": "...",
  "tags": "tag1, tag2, tag3"
}`;

      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        max_completion_tokens: 500,
      });

      const content = response.choices[0]?.message?.content || "{}";
      const parsed = JSON.parse(content);
      
      res.json({
        description: parsed.description || "",
        tags: parsed.tags || "",
      });
    } catch (error) {
      console.error("Error generating campaign content:", error);
      res.status(500).json({ message: "Failed to generate content" });
    }
  });
  
  // Track campaign click (public endpoint)
  app.get("/api/campaigns/:id/click", async (req, res) => {
    try {
      await storage.incrementCampaignClicks(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error tracking campaign click:", error);
      res.status(500).json({ message: "Failed to track click" });
    }
  });
  
  // ----- AUDIT LOGS ----- (admin only)
  app.get("/api/audit-logs", isAuthenticated, requireRole("admin"), async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 100;
      const logs = await storage.getAuditLogs(limit);
      res.json(logs);
    } catch (error) {
      console.error("Error fetching audit logs:", error);
      res.status(500).json({ message: "Failed to fetch audit logs" });
    }
  });
  
  // ----- PAGES (CMS) ----- (manager+ can manage)
  app.get("/api/pages", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const pages = await storage.getPages();
      res.json(pages);
    } catch (error) {
      console.error("Error fetching pages:", error);
      res.status(500).json({ message: "Failed to fetch pages" });
    }
  });
  
  app.get("/api/pages/:id", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const page = await storage.getPage(req.params.id);
      if (!page) {
        return res.status(404).json({ message: "Page not found" });
      }
      res.json(page);
    } catch (error) {
      console.error("Error fetching page:", error);
      res.status(500).json({ message: "Failed to fetch page" });
    }
  });
  
  app.post("/api/pages", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const authReq = req as AuthenticatedRequest;
      const page = await storage.createPage({
        ...req.body,
        updatedBy: authReq.adminUser?.id,
      });
      res.status(201).json(page);
    } catch (error) {
      console.error("Error creating page:", error);
      res.status(500).json({ message: "Failed to create page" });
    }
  });
  
  app.patch("/api/pages/:id", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const authReq = req as AuthenticatedRequest;
      const page = await storage.updatePage(req.params.id, {
        ...req.body,
        updatedBy: authReq.adminUser?.id,
      });
      if (!page) {
        return res.status(404).json({ message: "Page not found" });
      }
      res.json(page);
    } catch (error) {
      console.error("Error updating page:", error);
      res.status(500).json({ message: "Failed to update page" });
    }
  });
  
  app.delete("/api/pages/:id", isAuthenticated, requireRole("admin"), async (req, res) => {
    try {
      await storage.deletePage(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting page:", error);
      res.status(500).json({ message: "Failed to delete page" });
    }
  });
  
  // Public page by slug (for frontend rendering)
  app.get("/api/public/pages/:slug", async (req, res) => {
    try {
      const page = await storage.getPageBySlug(req.params.slug);
      if (!page || !page.published) {
        return res.status(404).json({ message: "Page not found" });
      }
      res.json(page);
    } catch (error) {
      console.error("Error fetching page:", error);
      res.status(500).json({ message: "Failed to fetch page" });
    }
  });
  
  // Navigation pages for public header/footer
  app.get("/api/public/navigation", async (req, res) => {
    try {
      const allPages = await storage.getPages();
      const publishedPages = allPages.filter(p => p.published);
      res.json({
        header: publishedPages.filter(p => p.showInHeader).sort((a, b) => (a.navOrder || 0) - (b.navOrder || 0)),
        footer: publishedPages.filter(p => p.showInFooter).sort((a, b) => (a.navOrder || 0) - (b.navOrder || 0)),
      });
    } catch (error) {
      console.error("Error fetching navigation:", error);
      res.status(500).json({ message: "Failed to fetch navigation" });
    }
  });
  
  // ----- PAGE TEMPLATES ----- (public read, admin manage)
  app.get("/api/templates", async (req, res) => {
    try {
      const templates = await storage.getPageTemplates();
      res.json(templates);
    } catch (error) {
      console.error("Error fetching templates:", error);
      res.status(500).json({ message: "Failed to fetch templates" });
    }
  });
  
  app.get("/api/templates/:key", async (req, res) => {
    try {
      const template = await storage.getPageTemplateByKey(req.params.key);
      if (!template) {
        return res.status(404).json({ message: "Template not found" });
      }
      res.json(template);
    } catch (error) {
      console.error("Error fetching template:", error);
      res.status(500).json({ message: "Failed to fetch template" });
    }
  });
  
  // ----- MEDIA LIBRARY ----- (manager+ can manage)
  app.get("/api/media", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const media = await storage.getMedia();
      res.json(media);
    } catch (error) {
      console.error("Error fetching media:", error);
      res.status(500).json({ message: "Failed to fetch media" });
    }
  });
  
  app.post("/api/media", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      const authReq = req as AuthenticatedRequest;
      const media = await storage.createMedia({
        ...req.body,
        uploadedBy: authReq.adminUser?.id,
      });
      res.status(201).json(media);
    } catch (error) {
      console.error("Error creating media:", error);
      res.status(500).json({ message: "Failed to create media" });
    }
  });
  
  app.delete("/api/media/:id", isAuthenticated, requireRole("admin", "manager"), async (req, res) => {
    try {
      await storage.deleteMedia(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting media:", error);
      res.status(500).json({ message: "Failed to delete media" });
    }
  });

  return httpServer;
}
