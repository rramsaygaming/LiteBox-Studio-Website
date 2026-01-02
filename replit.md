# The LiteBox - Production Website

## Overview

The LiteBox is a full-stack web application for a hospitality-driven creative environment in Hartford, CT. The platform serves corporate clients and brand teams looking for premium broadcast, content production, and culinary activation services. The application features a public-facing marketing website with lead capture capabilities and a protected admin dashboard for content management and lead tracking.

**Core Business Focus:**
1. Corporate Broadcast & Hybrid Events (executive town halls, panels, product launches)
2. Studio A — Brand Content & Production Days (interviews, campaigns, executive video)
3. Studio B — Kitchen + Bar Studio for Culinary & Hospitality Activations

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework:** React 18 with TypeScript
- **Routing:** Wouter (lightweight React router)
- **State Management:** TanStack React Query for server state
- **Styling:** Tailwind CSS with CSS variables for theming
- **Component Library:** shadcn/ui (Radix UI primitives with custom styling)
- **Build Tool:** Vite with React plugin

**Design System:**
- Typography: Inter font family via Google Fonts
- Color scheme: CSS variables with light/dark mode support via ThemeProvider
- Component styling follows design guidelines emphasizing hospitality warmth with corporate credibility

### Backend Architecture
- **Runtime:** Node.js with Express
- **Language:** TypeScript with ES modules
- **API Pattern:** RESTful endpoints under `/api` prefix
- **Authentication:** Custom email/password authentication with bcrypt, session-based with PostgreSQL session store
- **Build Output:** esbuild bundles server to CommonJS for production

**Key Server Components:**
- `server/routes.ts` - API route definitions for leads, content, case studies
- `server/storage.ts` - Data access layer interface with Drizzle ORM implementation
- `server/db.ts` - PostgreSQL connection pool configuration
- `server/auth.ts` - Custom authentication middleware with bcrypt password hashing

### Data Storage
- **Database:** PostgreSQL via Drizzle ORM
- **Schema Location:** `shared/schema.ts` with Zod validation schemas
- **Migrations:** Drizzle Kit with `drizzle-kit push` for schema sync

**Core Tables:**
- `leads` - Enhanced CRM with stages, scores (hot/warm/cold), owner assignment, next actions, follow-up tracking, UTM attribution
- `lead_activities` - Activity timeline (notes, calls, emails, meetings, stage changes)
- `campaigns` - UTM campaign tracking with source, medium, campaign tags, click/lead counts
- `pages` - CMS pages with template system, JSONB content blocks, SEO fields, navigation visibility, publish status
- `page_templates` - Template definitions with block configurations for each page type
- `media_library` - Uploaded media assets with object storage paths, metadata, alt text

### Template-Based CMS System
The CMS uses a flexible template system where pages are rendered dynamically based on their template type:

**Templates:**
- `home` - Hero image, intro text, studio showcase, CTA section
- `space` - Header, hero image, stats, detailed studio information with features
- `whatwedo` - Services overview with feature grid and capabilities
- `service` - Hero, intro, details list, feature grid, CTA (for events, content-production, culinary)
- `contact` - Header, intro, lead capture form
- `work` - Header with case studies portfolio

**Block Types:**
- `hero` - Full-screen hero with headline and background image
- `header` - Page header with headline and subheadline
- `heroImage` - Hero image with alt text
- `text` - Intro paragraphs
- `twoColumn` - Two-column layout with image and content
- `servicePillars` - Service cards with features and links
- `featureGrid` - Grid of features/capabilities
- `stats` - Statistics display
- `imageList` - Studio or project showcases with images
- `cta` - Call-to-action section

**Frontend Rendering:**
- `client/src/pages/cms-page.tsx` - Fetches page data by slug
- `client/src/components/template-renderer.tsx` - Renders template-specific layouts

**Additional Tables:**
- `case_studies` - Portfolio content with publish status
- `testimonials` - Client testimonials
- `faqs` - Frequently asked questions
- `site_content` - CMS content blocks
- `admin_users` - Admin user accounts with email/password (admin, manager, staff roles)
- `admin_sessions` - Session storage for admin authentication
- `settings` - Site configuration and integration settings
- `audit_logs` - Admin action tracking

### Authentication & Authorization
- Custom email/password authentication with bcrypt (12 rounds)
- Session storage in PostgreSQL using `connect-pg-simple`
- User sessions expire after 7 days

**Role-Based Access Control:**
- `admin` - Full access including Team Access management
- `manager` - Leads, Content, Analytics (no user management)
- `staff` - Leads only (view and update)

**Admin Authentication Flow:**
1. User visits `/admin` → redirects to `/admin/login`
2. If no admin users exist → Setup form to create first admin account
3. User enters email/password → credentials validated with bcrypt
4. Session created and user redirected to `/admin` dashboard
5. Role determines which features are accessible

**First-Time Setup:**
- When no admin users exist, the login page shows "Create Admin Account" form
- First user created is automatically assigned "admin" role
- Additional users can be added via Team Access page (admin only)

### Route Structure
**Public Routes:**
- `/` - Home page with service pillars
- `/space` - Studio showcase page
- `/what-we-do` - Service overview with links to detail pages
- `/events` - Event hosting services
- `/content-production` - Content production services
- `/culinary` - Culinary activation services
- `/work` - Case studies portfolio
- `/visit` - Contact/lead capture form

**Admin Routes (Protected by role):**
- `/admin/login` - Custom admin login page
- `/admin` - Dashboard with action panels (new leads today, overdue follow-ups, pipeline health, conversion metrics)
- `/admin/leads` - Enhanced CRM with list/Kanban views, lead scoring, activity timeline, bulk actions, campaign filtering
- `/admin/campaigns` - UTM campaign management with link builder and performance tracking (manager+)
- `/admin/content` - CMS with Pages editor (hero, SEO, navigation) and Media Library with image upload (manager+)
- `/admin/analytics` - Analytics dashboard (manager+)
- `/admin/users` - Team Access management (admin only)

## External Dependencies

### Database
- PostgreSQL database (required, connection via `DATABASE_URL` environment variable)
- Drizzle ORM for type-safe queries
- `connect-pg-simple` for session persistence

### Authentication
- Custom email/password authentication with bcrypt
- Requires `SESSION_SECRET` environment variable for secure sessions

### UI Components
- Radix UI primitives (dialog, dropdown, accordion, etc.)
- Embla Carousel for carousels
- Recharts for analytics charts
- Lucide React and React Icons for iconography

### Development Tools
- Vite dev server with HMR
- Replit-specific plugins for development (cartographer, dev-banner, error overlay)
- TypeScript with strict mode