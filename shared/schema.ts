import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Re-export auth models
export * from "./models/auth";

// Admin users with roles and credentials
export const adminUsers = pgTable("admin_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  role: varchar("role", { enum: ["admin", "manager", "staff"] }).notNull().default("staff"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertAdminUserSchema = createInsertSchema(adminUsers).omit({
  id: true,
  createdAt: true,
  passwordHash: true,
}).extend({
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type InsertAdminUser = z.infer<typeof insertAdminUserSchema>;
export type AdminUser = typeof adminUsers.$inferSelect;
export type AdminRole = "admin" | "manager" | "staff";

// Leads - Core CRM functionality
export const leads = pgTable("leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  company: varchar("company", { length: 255 }),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 50 }),
  inquiryType: varchar("inquiry_type", { enum: ["broadcast", "studio_a", "studio_b", "culinary", "not_sure", "custom"] }).notNull(),
  desiredDates: text("desired_dates"),
  estimatedScale: varchar("estimated_scale", { length: 255 }),
  priorities: text("priorities").array(),
  message: text("message"),
  // Source attribution
  source: varchar("source", { enum: ["direct", "website", "instagram", "facebook", "tiktok", "linkedin", "youtube", "google", "referral", "email", "other"] }),
  utmSource: varchar("utm_source", { length: 255 }),
  utmMedium: varchar("utm_medium", { length: 255 }),
  utmCampaign: varchar("utm_campaign", { length: 255 }),
  utmContent: varchar("utm_content", { length: 255 }),
  utmTerm: varchar("utm_term", { length: 255 }),
  referrer: varchar("referrer", { length: 500 }),
  // Pipeline management
  stage: varchar("stage", { enum: ["new", "contacted", "walkthrough_scheduled", "proposal_sent", "won", "lost"] }).notNull().default("new"),
  score: varchar("score", { enum: ["hot", "warm", "cold"] }).default("warm"),
  assignedTo: varchar("assigned_to"),
  // Follow-up tracking
  nextAction: text("next_action"),
  nextActionAt: timestamp("next_action_at"),
  lastContactedAt: timestamp("last_contacted_at"),
  // Content
  notes: text("notes"),
  // Kanban ordering
  boardOrder: integer("board_order").default(0),
  // Timestamps
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertLeadSchema = createInsertSchema(leads).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  stage: true,
  assignedTo: true,
  notes: true,
});

export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leads.$inferSelect;

// Lead activities for tracking
export const leadActivities = pgTable("lead_activities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  leadId: varchar("lead_id").notNull(),
  type: varchar("type", { enum: ["note", "email", "call", "meeting", "stage_change", "assignment"] }).notNull(),
  description: text("description").notNull(),
  createdBy: varchar("created_by"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const leadActivitiesRelations = relations(leadActivities, ({ one }) => ({
  lead: one(leads, {
    fields: [leadActivities.leadId],
    references: [leads.id],
  }),
}));

// Contacts - Company and contact records
export const contacts = pgTable("contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  company: varchar("company", { length: 255 }),
  email: varchar("email", { length: 255 }),
  phone: varchar("phone", { length: 50 }),
  tags: text("tags").array(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertContactSchema = createInsertSchema(contacts).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertContact = z.infer<typeof insertContactSchema>;
export type Contact = typeof contacts.$inferSelect;

// Case studies
export const caseStudies = pgTable("case_studies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title", { length: 255 }).notNull(),
  client: varchar("client", { length: 255 }).notNull(),
  category: varchar("category", { enum: ["broadcast", "content", "culinary"] }).notNull(),
  description: text("description").notNull(),
  heroImage: varchar("hero_image", { length: 500 }),
  gallery: text("gallery").array(),
  featured: boolean("featured").default(false),
  published: boolean("published").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertCaseStudySchema = createInsertSchema(caseStudies).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertCaseStudy = z.infer<typeof insertCaseStudySchema>;
export type CaseStudy = typeof caseStudies.$inferSelect;

// Testimonials
export const testimonials = pgTable("testimonials", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  company: varchar("company", { length: 255 }),
  title: varchar("title", { length: 255 }),
  quote: text("quote").notNull(),
  image: varchar("image", { length: 500 }),
  featured: boolean("featured").default(false),
  published: boolean("published").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTestimonialSchema = createInsertSchema(testimonials).omit({
  id: true,
  createdAt: true,
});

export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
export type Testimonial = typeof testimonials.$inferSelect;

// Site content for CMS
export const siteContent = pgTable("site_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  section: varchar("section", { length: 100 }).notNull().unique(),
  content: jsonb("content").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
  updatedBy: varchar("updated_by"),
});

export const insertSiteContentSchema = createInsertSchema(siteContent).omit({
  id: true,
  updatedAt: true,
});

export type InsertSiteContent = z.infer<typeof insertSiteContentSchema>;
export type SiteContent = typeof siteContent.$inferSelect;

// Email templates
export const emailTemplates = pgTable("email_templates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 500 }).notNull(),
  body: text("body").notNull(),
  type: varchar("type", { enum: ["auto_response", "follow_up", "notification"] }).notNull(),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertEmailTemplateSchema = createInsertSchema(emailTemplates).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertEmailTemplate = z.infer<typeof insertEmailTemplateSchema>;
export type EmailTemplate = typeof emailTemplates.$inferSelect;

// Analytics events
export const analyticsEvents = pgTable("analytics_events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  eventType: varchar("event_type", { length: 100 }).notNull(),
  page: varchar("page", { length: 255 }),
  source: varchar("source", { length: 255 }),
  utmSource: varchar("utm_source", { length: 255 }),
  utmMedium: varchar("utm_medium", { length: 255 }),
  utmCampaign: varchar("utm_campaign", { length: 255 }),
  referrer: varchar("referrer", { length: 500 }),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertAnalyticsEventSchema = createInsertSchema(analyticsEvents).omit({
  id: true,
  createdAt: true,
});

export type InsertAnalyticsEvent = z.infer<typeof insertAnalyticsEventSchema>;
export type AnalyticsEvent = typeof analyticsEvents.$inferSelect;

// FAQs
export const faqs = pgTable("faqs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  category: varchar("category", { length: 100 }),
  order: integer("order").default(0),
  published: boolean("published").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFaqSchema = createInsertSchema(faqs).omit({
  id: true,
  createdAt: true,
});

export type InsertFaq = z.infer<typeof insertFaqSchema>;
export type Faq = typeof faqs.$inferSelect;

// Campaigns for UTM link tracking
export const campaigns = pgTable("campaigns", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  source: varchar("source", { enum: ["instagram", "facebook", "tiktok", "linkedin", "youtube", "google", "email", "other"] }).notNull(),
  medium: varchar("medium", { length: 100 }).notNull(),
  campaign: varchar("campaign", { length: 255 }).notNull(),
  content: varchar("content", { length: 255 }),
  term: varchar("term", { length: 255 }),
  targetUrl: varchar("target_url", { length: 1000 }).notNull(),
  shortCode: varchar("short_code", { length: 50 }),
  active: boolean("active").default(true),
  clicks: integer("clicks").default(0),
  leads: integer("leads").default(0),
  createdBy: varchar("created_by"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCampaignSchema = createInsertSchema(campaigns).omit({
  id: true,
  createdAt: true,
  clicks: true,
  leads: true,
});

export type InsertCampaign = z.infer<typeof insertCampaignSchema>;
export type Campaign = typeof campaigns.$inferSelect;

// Settings for integrations and site config
export const settings = pgTable("settings", {
  key: varchar("key", { length: 100 }).primaryKey(),
  value: text("value"),
  category: varchar("category", { length: 50 }),
  updatedAt: timestamp("updated_at").defaultNow(),
  updatedBy: varchar("updated_by"),
});

export const insertSettingSchema = createInsertSchema(settings).omit({
  updatedAt: true,
});

export type InsertSetting = z.infer<typeof insertSettingSchema>;
export type Setting = typeof settings.$inferSelect;

// Audit log for tracking admin actions
export const auditLogs = pgTable("audit_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  userName: varchar("user_name", { length: 255 }),
  action: varchar("action", { length: 100 }).notNull(),
  entityType: varchar("entity_type", { length: 50 }),
  entityId: varchar("entity_id"),
  details: jsonb("details"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertAuditLogSchema = createInsertSchema(auditLogs).omit({
  id: true,
  createdAt: true,
});

export type InsertAuditLog = z.infer<typeof insertAuditLogSchema>;
export type AuditLog = typeof auditLogs.$inferSelect;

// Pages for CMS - editable page content with navigation visibility
export const pages = pgTable("pages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  templateKey: varchar("template_key", { length: 50 }),
  heroImage: varchar("hero_image", { length: 500 }),
  heroHeadline: varchar("hero_headline", { length: 255 }),
  heroSubheadline: text("hero_subheadline"),
  content: jsonb("content").$type<PageContent>(),
  seoTitle: varchar("seo_title", { length: 255 }),
  seoDescription: text("seo_description"),
  showInHeader: boolean("show_in_header").default(false),
  showInFooter: boolean("show_in_footer").default(false),
  navOrder: integer("nav_order").default(0),
  published: boolean("published").default(true),
  updatedAt: timestamp("updated_at").defaultNow(),
  updatedBy: varchar("updated_by"),
});

export const insertPageSchema = createInsertSchema(pages).omit({
  id: true,
  updatedAt: true,
});

export type InsertPage = z.infer<typeof insertPageSchema>;
export type Page = typeof pages.$inferSelect;

// Page templates - defines available block structures for different page types
export const pageTemplates = pgTable("page_templates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: varchar("key", { length: 50 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  blocks: jsonb("blocks").notNull().$type<PageTemplateBlock[]>(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPageTemplateSchema = createInsertSchema(pageTemplates).omit({
  id: true,
  createdAt: true,
});

export type InsertPageTemplate = z.infer<typeof insertPageTemplateSchema>;
export type PageTemplate = typeof pageTemplates.$inferSelect;

// Block type definitions for templates
export type PageTemplateBlock = {
  key: string;
  type: BlockType;
  label: string;
  order: number;
  required?: boolean;
};

export type BlockType = 
  | "hero"           // Full-screen hero with image overlay
  | "header"         // Simple heading + subtitle
  | "heroImage"      // Large featured image
  | "text"           // Rich text paragraphs
  | "twoColumn"      // Two-column card layout
  | "servicePillars" // Alternating image/text sections
  | "featureGrid"    // Grid of features/capabilities
  | "stats"          // Statistics row
  | "imageList"      // Image with bullet list
  | "cta";           // Call to action section

// Block content types for each block type
export interface HeroBlockContent {
  image?: string;
  headline: string;
  subheadline?: string;
}

export interface HeaderBlockContent {
  headline: string;
  subheadline?: string;
}

export interface HeroImageBlockContent {
  image: string;
  alt?: string;
}

export interface TextBlockContent {
  paragraphs: string[];
}

export interface TwoColumnBlockContent {
  items: Array<{
    title: string;
    description: string;
    image?: string;
    features?: string[];
  }>;
}

export interface ServicePillarItem {
  title: string;
  description: string;
  image?: string;
  features?: string[];
  linkText?: string;
  linkUrl?: string;
}

export interface ServicePillarsBlockContent {
  items: ServicePillarItem[];
}

export interface FeatureGridBlockContent {
  title?: string;
  features: string[];
  columns?: number;
}

export interface StatsBlockContent {
  stats: Array<{
    value: string;
    label: string;
  }>;
}

export interface ImageListBlockContent {
  image: string;
  imageAlt?: string;
  title?: string;
  items: string[];
}

export interface CtaBlockContent {
  headline: string;
  subheadline?: string;
  buttonText: string;
  buttonLink: string;
}

// Union type for all block content
export type BlockContent = 
  | HeroBlockContent
  | HeaderBlockContent
  | HeroImageBlockContent
  | TextBlockContent
  | TwoColumnBlockContent
  | ServicePillarsBlockContent
  | FeatureGridBlockContent
  | StatsBlockContent
  | ImageListBlockContent
  | CtaBlockContent;

// Page content structure stored in pages.content
export interface PageContent {
  blocks: Record<string, BlockContent>;
}

// Media library for uploaded images
export const mediaLibrary = pgTable("media_library", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  filename: varchar("filename", { length: 255 }).notNull(),
  originalName: varchar("original_name", { length: 255 }).notNull(),
  mimeType: varchar("mime_type", { length: 100 }).notNull(),
  size: integer("size").notNull(),
  objectPath: varchar("object_path", { length: 500 }).notNull(),
  altText: varchar("alt_text", { length: 255 }),
  category: varchar("category", { length: 50 }),
  uploadedBy: varchar("uploaded_by"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMediaSchema = createInsertSchema(mediaLibrary).omit({
  id: true,
  createdAt: true,
});

export type InsertMedia = z.infer<typeof insertMediaSchema>;
export type Media = typeof mediaLibrary.$inferSelect;
