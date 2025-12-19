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
- **Authentication:** Replit Auth with OpenID Connect, session-based with PostgreSQL session store
- **Build Output:** esbuild bundles server to CommonJS for production

**Key Server Components:**
- `server/routes.ts` - API route definitions for leads, content, case studies
- `server/storage.ts` - Data access layer interface with Drizzle ORM implementation
- `server/db.ts` - PostgreSQL connection pool configuration
- `server/replit_integrations/auth/` - Authentication middleware and user storage

### Data Storage
- **Database:** PostgreSQL via Drizzle ORM
- **Schema Location:** `shared/schema.ts` with Zod validation schemas
- **Migrations:** Drizzle Kit with `drizzle-kit push` for schema sync

**Core Tables:**
- `leads` - CRM lead management with stages (new → won/lost)
- `case_studies` - Portfolio content with publish status
- `testimonials` - Client testimonials
- `faqs` - Frequently asked questions
- `site_content` - CMS content blocks
- `users` / `sessions` - Replit Auth user and session storage
- `admin_users` - Role-based admin access (admin, manager, staff)

### Authentication & Authorization
- Replit Auth via OpenID Connect protocol
- Session storage in PostgreSQL using `connect-pg-simple`
- User sessions expire after 7 days

**Role-Based Access Control:**
- `admin` - Full access including Team Access, Email Templates
- `manager` - Leads, Content, Analytics, FAQs (no user management)
- `staff` - Leads only (view and update)

**Admin Authentication Flow:**
1. User visits `/admin` → redirects to `/admin/login` (custom login page)
2. User clicks "Sign in with Replit" → Replit OAuth flow
3. After OAuth, user role is checked in `admin_users` table
4. If no admin role → "Access Denied" page with user ID displayed
5. If has admin role → redirect to `/admin` dashboard

**Master Admin Setup:**
- Set `MASTER_ADMIN_REPLIT_ID` environment variable to your Replit user ID
- On server startup, this ID is automatically added to `admin_users` with role "admin"
- To find your Replit ID: Sign in to admin, view the "Access Denied" page, copy the ID shown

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
- `/admin` - Dashboard overview (all roles)
- `/admin/leads` - Lead management CRM (all roles)
- `/admin/content` - Content management (manager+)
- `/admin/analytics` - Analytics dashboard (manager+)
- `/admin/users` - Team Access management (admin only)

## External Dependencies

### Database
- PostgreSQL database (required, connection via `DATABASE_URL` environment variable)
- Drizzle ORM for type-safe queries
- `connect-pg-simple` for session persistence

### Authentication
- Replit Auth (OpenID Connect)
- Requires `ISSUER_URL`, `REPL_ID`, and `SESSION_SECRET` environment variables

### UI Components
- Radix UI primitives (dialog, dropdown, accordion, etc.)
- Embla Carousel for carousels
- Recharts for analytics charts
- Lucide React and React Icons for iconography

### Development Tools
- Vite dev server with HMR
- Replit-specific plugins for development (cartographer, dev-banner, error overlay)
- TypeScript with strict mode