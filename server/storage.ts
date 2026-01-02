import {
  leads,
  contacts,
  caseStudies,
  testimonials,
  siteContent,
  emailTemplates,
  analyticsEvents,
  faqs,
  leadActivities,
  adminUsers,
  campaigns,
  settings,
  auditLogs,
  pages,
  mediaLibrary,
  pageTemplates,
  type Lead,
  type InsertLead,
  type Contact,
  type InsertContact,
  type CaseStudy,
  type InsertCaseStudy,
  type Testimonial,
  type InsertTestimonial,
  type SiteContent,
  type InsertSiteContent,
  type EmailTemplate,
  type InsertEmailTemplate,
  type AnalyticsEvent,
  type InsertAnalyticsEvent,
  type Faq,
  type InsertFaq,
  type Campaign,
  type InsertCampaign,
  type Setting,
  type InsertSetting,
  type AuditLog,
  type InsertAuditLog,
  type Page,
  type InsertPage,
  type Media,
  type InsertMedia,
  type PageTemplate,
  type InsertPageTemplate,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, ilike, or, sql, gte, lte, isNull, asc } from "drizzle-orm";

// Lead activity type for timeline
export interface LeadActivity {
  id: string;
  leadId: string;
  type: "note" | "email" | "call" | "meeting" | "stage_change" | "assignment";
  description: string;
  createdBy: string | null;
  createdAt: Date | null;
}

export interface LeadFilters {
  stage?: string;
  score?: string;
  assignedTo?: string;
  source?: string;
  search?: string;
  overdue?: boolean;
  newToday?: boolean;
}

export interface IStorage {
  // Leads
  getLeads(filters?: LeadFilters): Promise<Lead[]>;
  getLeadsByStage(): Promise<Record<string, Lead[]>>;
  getLead(id: string): Promise<Lead | undefined>;
  createLead(lead: InsertLead): Promise<Lead>;
  updateLead(id: string, data: Partial<Lead>): Promise<Lead | undefined>;
  updateLeadsBulk(ids: string[], data: Partial<Lead>): Promise<number>;
  deleteLead(id: string): Promise<boolean>;
  getOverdueLeads(): Promise<Lead[]>;
  getLeadsCreatedToday(): Promise<Lead[]>;
  
  // Lead Activities
  getLeadActivities(leadId: string): Promise<LeadActivity[]>;
  createLeadActivity(activity: { leadId: string; type: LeadActivity["type"]; description: string; createdBy?: string }): Promise<LeadActivity>;

  // Contacts
  getContacts(): Promise<Contact[]>;
  getContact(id: string): Promise<Contact | undefined>;
  createContact(contact: InsertContact): Promise<Contact>;
  updateContact(id: string, data: Partial<Contact>): Promise<Contact | undefined>;
  deleteContact(id: string): Promise<boolean>;

  // Case Studies
  getCaseStudies(): Promise<CaseStudy[]>;
  getPublishedCaseStudies(): Promise<CaseStudy[]>;
  getCaseStudy(id: string): Promise<CaseStudy | undefined>;
  createCaseStudy(caseStudy: InsertCaseStudy): Promise<CaseStudy>;
  updateCaseStudy(id: string, data: Partial<CaseStudy>): Promise<CaseStudy | undefined>;
  deleteCaseStudy(id: string): Promise<boolean>;

  // Testimonials
  getTestimonials(): Promise<Testimonial[]>;
  getPublishedTestimonials(): Promise<Testimonial[]>;
  getTestimonial(id: string): Promise<Testimonial | undefined>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  updateTestimonial(id: string, data: Partial<Testimonial>): Promise<Testimonial | undefined>;
  deleteTestimonial(id: string): Promise<boolean>;

  // Site Content
  getSiteContent(section: string): Promise<SiteContent | undefined>;
  getAllSiteContent(): Promise<SiteContent[]>;
  upsertSiteContent(content: InsertSiteContent): Promise<SiteContent>;

  // Email Templates
  getEmailTemplates(): Promise<EmailTemplate[]>;
  getEmailTemplate(id: string): Promise<EmailTemplate | undefined>;
  createEmailTemplate(template: InsertEmailTemplate): Promise<EmailTemplate>;
  updateEmailTemplate(id: string, data: Partial<EmailTemplate>): Promise<EmailTemplate | undefined>;
  deleteEmailTemplate(id: string): Promise<boolean>;

  // Analytics
  trackEvent(event: InsertAnalyticsEvent): Promise<AnalyticsEvent>;
  getAnalyticsEvents(days?: number): Promise<AnalyticsEvent[]>;

  // FAQs
  getFaqs(): Promise<Faq[]>;
  getPublishedFaqs(): Promise<Faq[]>;
  getFaq(id: string): Promise<Faq | undefined>;
  createFaq(faq: InsertFaq): Promise<Faq>;
  updateFaq(id: string, data: Partial<Faq>): Promise<Faq | undefined>;
  deleteFaq(id: string): Promise<boolean>;
  
  // Campaigns
  getCampaigns(): Promise<Campaign[]>;
  getCampaign(id: string): Promise<Campaign | undefined>;
  createCampaign(campaign: InsertCampaign): Promise<Campaign>;
  updateCampaign(id: string, data: Partial<Campaign>): Promise<Campaign | undefined>;
  deleteCampaign(id: string): Promise<boolean>;
  incrementCampaignClicks(id: string): Promise<void>;
  
  // Settings
  getSetting(key: string): Promise<Setting | undefined>;
  getSettingsByCategory(category: string): Promise<Setting[]>;
  upsertSetting(setting: InsertSetting): Promise<Setting>;
  
  // Audit Logs
  createAuditLog(log: InsertAuditLog): Promise<AuditLog>;
  getAuditLogs(limit?: number): Promise<AuditLog[]>;
  getAuditLogsForEntity(entityType: string, entityId: string): Promise<AuditLog[]>;
  
  // Dashboard Stats
  getDashboardStats(): Promise<{
    totalLeads: number;
    newLeadsToday: number;
    overdueFollowUps: number;
    walkthroughsToday: number;
    pipelineByStage: Record<string, number>;
    topSources: Array<{ source: string; count: number }>;
    conversionRate: number;
  }>;
  
  // Pages (CMS)
  getPages(): Promise<Page[]>;
  getPage(id: string): Promise<Page | undefined>;
  getPageBySlug(slug: string): Promise<Page | undefined>;
  createPage(page: InsertPage): Promise<Page>;
  updatePage(id: string, data: Partial<Page>): Promise<Page | undefined>;
  deletePage(id: string): Promise<boolean>;
  
  // Media Library
  getMedia(): Promise<Media[]>;
  getMediaItem(id: string): Promise<Media | undefined>;
  createMedia(media: InsertMedia): Promise<Media>;
  deleteMedia(id: string): Promise<boolean>;
  
  // Page Templates
  getPageTemplates(): Promise<PageTemplate[]>;
  getPageTemplate(id: string): Promise<PageTemplate | undefined>;
  getPageTemplateByKey(key: string): Promise<PageTemplate | undefined>;
  createPageTemplate(template: InsertPageTemplate): Promise<PageTemplate>;
  updatePageTemplate(id: string, data: Partial<PageTemplate>): Promise<PageTemplate | undefined>;
  deletePageTemplate(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // Leads
  async getLeads(filters?: LeadFilters): Promise<Lead[]> {
    let query = db.select().from(leads);
    const conditions = [];
    
    if (filters?.stage && filters.stage !== 'all') {
      conditions.push(eq(leads.stage, filters.stage as any));
    }
    if (filters?.score && filters.score !== 'all') {
      conditions.push(eq(leads.score, filters.score as any));
    }
    if (filters?.assignedTo) {
      conditions.push(eq(leads.assignedTo, filters.assignedTo));
    }
    if (filters?.source && filters.source !== 'all') {
      conditions.push(eq(leads.source, filters.source as any));
    }
    if (filters?.search) {
      conditions.push(
        or(
          ilike(leads.name, `%${filters.search}%`),
          ilike(leads.email, `%${filters.search}%`),
          ilike(leads.company, `%${filters.search}%`)
        )
      );
    }
    if (filters?.overdue) {
      const now = new Date();
      conditions.push(lte(leads.nextActionAt, now));
    }
    if (filters?.newToday) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      conditions.push(gte(leads.createdAt, today));
    }
    
    if (conditions.length > 0) {
      return db.select().from(leads).where(and(...conditions)).orderBy(desc(leads.createdAt));
    }
    return db.select().from(leads).orderBy(desc(leads.createdAt));
  }
  
  async getLeadsByStage(): Promise<Record<string, Lead[]>> {
    const allLeads = await db.select().from(leads).orderBy(asc(leads.boardOrder), desc(leads.createdAt));
    const grouped: Record<string, Lead[]> = {
      new: [],
      contacted: [],
      walkthrough_scheduled: [],
      proposal_sent: [],
      won: [],
      lost: [],
    };
    for (const lead of allLeads) {
      if (grouped[lead.stage]) {
        grouped[lead.stage].push(lead);
      }
    }
    return grouped;
  }

  async getLead(id: string): Promise<Lead | undefined> {
    const [lead] = await db.select().from(leads).where(eq(leads.id, id));
    return lead;
  }

  async createLead(lead: InsertLead): Promise<Lead> {
    const [newLead] = await db.insert(leads).values(lead).returning();
    return newLead;
  }

  async updateLead(id: string, data: Partial<Lead>): Promise<Lead | undefined> {
    const [updated] = await db
      .update(leads)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(leads.id, id))
      .returning();
    return updated;
  }
  
  async updateLeadsBulk(ids: string[], data: Partial<Lead>): Promise<number> {
    if (ids.length === 0) return 0;
    const result = await db
      .update(leads)
      .set({ ...data, updatedAt: new Date() })
      .where(sql`${leads.id} = ANY(ARRAY[${sql.join(ids.map(id => sql`${id}`), sql`, `)}]::varchar[])`);
    return ids.length;
  }

  async deleteLead(id: string): Promise<boolean> {
    await db.delete(leads).where(eq(leads.id, id));
    return true;
  }
  
  async getOverdueLeads(): Promise<Lead[]> {
    const now = new Date();
    return db.select().from(leads)
      .where(and(
        lte(leads.nextActionAt, now),
        sql`${leads.stage} NOT IN ('won', 'lost')`
      ))
      .orderBy(asc(leads.nextActionAt));
  }
  
  async getLeadsCreatedToday(): Promise<Lead[]> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return db.select().from(leads)
      .where(gte(leads.createdAt, today))
      .orderBy(desc(leads.createdAt));
  }
  
  // Lead Activities
  async getLeadActivities(leadId: string): Promise<LeadActivity[]> {
    const activities = await db.select().from(leadActivities)
      .where(eq(leadActivities.leadId, leadId))
      .orderBy(desc(leadActivities.createdAt));
    return activities as LeadActivity[];
  }
  
  async createLeadActivity(activity: { leadId: string; type: LeadActivity["type"]; description: string; createdBy?: string }): Promise<LeadActivity> {
    const [newActivity] = await db.insert(leadActivities).values({
      leadId: activity.leadId,
      type: activity.type,
      description: activity.description,
      createdBy: activity.createdBy || null,
    }).returning();
    return newActivity as LeadActivity;
  }

  // Contacts
  async getContacts(): Promise<Contact[]> {
    return db.select().from(contacts).orderBy(desc(contacts.createdAt));
  }

  async getContact(id: string): Promise<Contact | undefined> {
    const [contact] = await db.select().from(contacts).where(eq(contacts.id, id));
    return contact;
  }

  async createContact(contact: InsertContact): Promise<Contact> {
    const [newContact] = await db.insert(contacts).values(contact).returning();
    return newContact;
  }

  async updateContact(id: string, data: Partial<Contact>): Promise<Contact | undefined> {
    const [updated] = await db
      .update(contacts)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(contacts.id, id))
      .returning();
    return updated;
  }

  async deleteContact(id: string): Promise<boolean> {
    await db.delete(contacts).where(eq(contacts.id, id));
    return true;
  }

  // Case Studies
  async getCaseStudies(): Promise<CaseStudy[]> {
    return db.select().from(caseStudies).orderBy(desc(caseStudies.createdAt));
  }

  async getPublishedCaseStudies(): Promise<CaseStudy[]> {
    return db
      .select()
      .from(caseStudies)
      .where(eq(caseStudies.published, true))
      .orderBy(desc(caseStudies.createdAt));
  }

  async getCaseStudy(id: string): Promise<CaseStudy | undefined> {
    const [study] = await db.select().from(caseStudies).where(eq(caseStudies.id, id));
    return study;
  }

  async createCaseStudy(caseStudy: InsertCaseStudy): Promise<CaseStudy> {
    const [newStudy] = await db.insert(caseStudies).values(caseStudy).returning();
    return newStudy;
  }

  async updateCaseStudy(id: string, data: Partial<CaseStudy>): Promise<CaseStudy | undefined> {
    const [updated] = await db
      .update(caseStudies)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(caseStudies.id, id))
      .returning();
    return updated;
  }

  async deleteCaseStudy(id: string): Promise<boolean> {
    await db.delete(caseStudies).where(eq(caseStudies.id, id));
    return true;
  }

  // Testimonials
  async getTestimonials(): Promise<Testimonial[]> {
    return db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
  }

  async getPublishedTestimonials(): Promise<Testimonial[]> {
    return db
      .select()
      .from(testimonials)
      .where(eq(testimonials.published, true))
      .orderBy(desc(testimonials.createdAt));
  }

  async getTestimonial(id: string): Promise<Testimonial | undefined> {
    const [testimonial] = await db
      .select()
      .from(testimonials)
      .where(eq(testimonials.id, id));
    return testimonial;
  }

  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const [newTestimonial] = await db
      .insert(testimonials)
      .values(testimonial)
      .returning();
    return newTestimonial;
  }

  async updateTestimonial(
    id: string,
    data: Partial<Testimonial>
  ): Promise<Testimonial | undefined> {
    const [updated] = await db
      .update(testimonials)
      .set(data)
      .where(eq(testimonials.id, id))
      .returning();
    return updated;
  }

  async deleteTestimonial(id: string): Promise<boolean> {
    await db.delete(testimonials).where(eq(testimonials.id, id));
    return true;
  }

  // Site Content
  async getSiteContent(section: string): Promise<SiteContent | undefined> {
    const [content] = await db
      .select()
      .from(siteContent)
      .where(eq(siteContent.section, section));
    return content;
  }

  async getAllSiteContent(): Promise<SiteContent[]> {
    return db.select().from(siteContent);
  }

  async upsertSiteContent(content: InsertSiteContent): Promise<SiteContent> {
    const [result] = await db
      .insert(siteContent)
      .values(content)
      .onConflictDoUpdate({
        target: siteContent.section,
        set: { content: content.content, updatedAt: new Date() },
      })
      .returning();
    return result;
  }

  // Email Templates
  async getEmailTemplates(): Promise<EmailTemplate[]> {
    return db.select().from(emailTemplates).orderBy(desc(emailTemplates.createdAt));
  }

  async getEmailTemplate(id: string): Promise<EmailTemplate | undefined> {
    const [template] = await db
      .select()
      .from(emailTemplates)
      .where(eq(emailTemplates.id, id));
    return template;
  }

  async createEmailTemplate(template: InsertEmailTemplate): Promise<EmailTemplate> {
    const [newTemplate] = await db
      .insert(emailTemplates)
      .values(template)
      .returning();
    return newTemplate;
  }

  async updateEmailTemplate(
    id: string,
    data: Partial<EmailTemplate>
  ): Promise<EmailTemplate | undefined> {
    const [updated] = await db
      .update(emailTemplates)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(emailTemplates.id, id))
      .returning();
    return updated;
  }

  async deleteEmailTemplate(id: string): Promise<boolean> {
    await db.delete(emailTemplates).where(eq(emailTemplates.id, id));
    return true;
  }

  // Analytics
  async trackEvent(event: InsertAnalyticsEvent): Promise<AnalyticsEvent> {
    const [newEvent] = await db
      .insert(analyticsEvents)
      .values(event)
      .returning();
    return newEvent;
  }

  async getAnalyticsEvents(days: number = 30): Promise<AnalyticsEvent[]> {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    return db
      .select()
      .from(analyticsEvents)
      .where(sql`${analyticsEvents.createdAt} >= ${cutoff}`)
      .orderBy(desc(analyticsEvents.createdAt));
  }

  // FAQs
  async getFaqs(): Promise<Faq[]> {
    return db.select().from(faqs).orderBy(faqs.order);
  }

  async getPublishedFaqs(): Promise<Faq[]> {
    return db
      .select()
      .from(faqs)
      .where(eq(faqs.published, true))
      .orderBy(faqs.order);
  }

  async getFaq(id: string): Promise<Faq | undefined> {
    const [faq] = await db.select().from(faqs).where(eq(faqs.id, id));
    return faq;
  }

  async createFaq(faq: InsertFaq): Promise<Faq> {
    const [newFaq] = await db.insert(faqs).values(faq).returning();
    return newFaq;
  }

  async updateFaq(id: string, data: Partial<Faq>): Promise<Faq | undefined> {
    const [updated] = await db
      .update(faqs)
      .set(data)
      .where(eq(faqs.id, id))
      .returning();
    return updated;
  }

  async deleteFaq(id: string): Promise<boolean> {
    await db.delete(faqs).where(eq(faqs.id, id));
    return true;
  }
  
  // Campaigns
  async getCampaigns(): Promise<Campaign[]> {
    return db.select().from(campaigns).orderBy(desc(campaigns.createdAt));
  }
  
  async getCampaign(id: string): Promise<Campaign | undefined> {
    const [campaign] = await db.select().from(campaigns).where(eq(campaigns.id, id));
    return campaign;
  }
  
  async createCampaign(campaign: InsertCampaign): Promise<Campaign> {
    const [newCampaign] = await db.insert(campaigns).values(campaign).returning();
    return newCampaign;
  }
  
  async updateCampaign(id: string, data: Partial<Campaign>): Promise<Campaign | undefined> {
    const [updated] = await db
      .update(campaigns)
      .set(data)
      .where(eq(campaigns.id, id))
      .returning();
    return updated;
  }
  
  async deleteCampaign(id: string): Promise<boolean> {
    await db.delete(campaigns).where(eq(campaigns.id, id));
    return true;
  }
  
  async incrementCampaignClicks(id: string): Promise<void> {
    await db.update(campaigns)
      .set({ clicks: sql`${campaigns.clicks} + 1` })
      .where(eq(campaigns.id, id));
  }
  
  // Settings
  async getSetting(key: string): Promise<Setting | undefined> {
    const [setting] = await db.select().from(settings).where(eq(settings.key, key));
    return setting;
  }
  
  async getSettingsByCategory(category: string): Promise<Setting[]> {
    return db.select().from(settings).where(eq(settings.category, category));
  }
  
  async upsertSetting(setting: InsertSetting): Promise<Setting> {
    const [result] = await db.insert(settings).values(setting)
      .onConflictDoUpdate({
        target: settings.key,
        set: { value: setting.value, category: setting.category, updatedAt: new Date(), updatedBy: setting.updatedBy },
      })
      .returning();
    return result;
  }
  
  // Audit Logs
  async createAuditLog(log: InsertAuditLog): Promise<AuditLog> {
    const [newLog] = await db.insert(auditLogs).values(log).returning();
    return newLog;
  }
  
  async getAuditLogs(limit: number = 100): Promise<AuditLog[]> {
    return db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(limit);
  }
  
  async getAuditLogsForEntity(entityType: string, entityId: string): Promise<AuditLog[]> {
    return db.select().from(auditLogs)
      .where(and(
        eq(auditLogs.entityType, entityType),
        eq(auditLogs.entityId, entityId)
      ))
      .orderBy(desc(auditLogs.createdAt));
  }
  
  // Dashboard Stats
  async getDashboardStats(): Promise<{
    totalLeads: number;
    newLeadsToday: number;
    overdueFollowUps: number;
    walkthroughsToday: number;
    pipelineByStage: Record<string, number>;
    topSources: Array<{ source: string; count: number }>;
    conversionRate: number;
  }> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const now = new Date();
    
    // Get all leads for calculations
    const allLeads = await db.select().from(leads);
    
    // Total leads
    const totalLeads = allLeads.length;
    
    // New leads today
    const newLeadsToday = allLeads.filter(l => 
      l.createdAt && new Date(l.createdAt) >= today
    ).length;
    
    // Overdue follow-ups
    const overdueFollowUps = allLeads.filter(l => 
      l.nextActionAt && 
      new Date(l.nextActionAt) < now && 
      l.stage !== 'won' && 
      l.stage !== 'lost'
    ).length;
    
    // Walkthroughs scheduled for today
    const walkthroughsToday = allLeads.filter(l =>
      l.stage === 'walkthrough_scheduled' &&
      l.nextActionAt &&
      new Date(l.nextActionAt).toDateString() === today.toDateString()
    ).length;
    
    // Pipeline by stage
    const pipelineByStage: Record<string, number> = {
      new: 0,
      contacted: 0,
      walkthrough_scheduled: 0,
      proposal_sent: 0,
      won: 0,
      lost: 0,
    };
    for (const lead of allLeads) {
      if (pipelineByStage[lead.stage] !== undefined) {
        pipelineByStage[lead.stage]++;
      }
    }
    
    // Top sources
    const sourceCounts: Record<string, number> = {};
    for (const lead of allLeads) {
      const source = lead.source || 'unknown';
      sourceCounts[source] = (sourceCounts[source] || 0) + 1;
    }
    const topSources = Object.entries(sourceCounts)
      .map(([source, count]) => ({ source, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    
    // Conversion rate (won / (won + lost))
    const won = pipelineByStage.won;
    const lost = pipelineByStage.lost;
    const conversionRate = (won + lost) > 0 ? (won / (won + lost)) * 100 : 0;
    
    return {
      totalLeads,
      newLeadsToday,
      overdueFollowUps,
      walkthroughsToday,
      pipelineByStage,
      topSources,
      conversionRate,
    };
  }
  
  // Pages (CMS)
  async getPages(): Promise<Page[]> {
    return db.select().from(pages).orderBy(asc(pages.navOrder), asc(pages.title));
  }
  
  async getPage(id: string): Promise<Page | undefined> {
    const [page] = await db.select().from(pages).where(eq(pages.id, id));
    return page;
  }
  
  async getPageBySlug(slug: string): Promise<Page | undefined> {
    const [page] = await db.select().from(pages).where(eq(pages.slug, slug));
    return page;
  }
  
  async createPage(page: InsertPage): Promise<Page> {
    const [newPage] = await db.insert(pages).values(page).returning();
    return newPage;
  }
  
  async updatePage(id: string, data: Partial<Page>): Promise<Page | undefined> {
    const [updated] = await db
      .update(pages)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(pages.id, id))
      .returning();
    return updated;
  }
  
  async deletePage(id: string): Promise<boolean> {
    const result = await db.delete(pages).where(eq(pages.id, id));
    return true;
  }
  
  // Media Library
  async getMedia(): Promise<Media[]> {
    return db.select().from(mediaLibrary).orderBy(desc(mediaLibrary.createdAt));
  }
  
  async getMediaItem(id: string): Promise<Media | undefined> {
    const [media] = await db.select().from(mediaLibrary).where(eq(mediaLibrary.id, id));
    return media;
  }
  
  async createMedia(media: InsertMedia): Promise<Media> {
    const [newMedia] = await db.insert(mediaLibrary).values(media).returning();
    return newMedia;
  }
  
  async deleteMedia(id: string): Promise<boolean> {
    await db.delete(mediaLibrary).where(eq(mediaLibrary.id, id));
    return true;
  }
  
  // Page Templates
  async getPageTemplates(): Promise<PageTemplate[]> {
    return db.select().from(pageTemplates).orderBy(asc(pageTemplates.name));
  }
  
  async getPageTemplate(id: string): Promise<PageTemplate | undefined> {
    const [template] = await db.select().from(pageTemplates).where(eq(pageTemplates.id, id));
    return template;
  }
  
  async getPageTemplateByKey(key: string): Promise<PageTemplate | undefined> {
    const [template] = await db.select().from(pageTemplates).where(eq(pageTemplates.key, key));
    return template;
  }
  
  async createPageTemplate(template: InsertPageTemplate): Promise<PageTemplate> {
    const [newTemplate] = await db.insert(pageTemplates).values(template).returning();
    return newTemplate;
  }
  
  async updatePageTemplate(id: string, data: Partial<PageTemplate>): Promise<PageTemplate | undefined> {
    const [updated] = await db
      .update(pageTemplates)
      .set(data)
      .where(eq(pageTemplates.id, id))
      .returning();
    return updated;
  }
  
  async deletePageTemplate(id: string): Promise<boolean> {
    await db.delete(pageTemplates).where(eq(pageTemplates.id, id));
    return true;
  }
}

export const storage = new DatabaseStorage();
