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
- Protected admin routes require authentication via `isAuthenticated` middleware
- User sessions expire after 7 days

### Route Structure
**Public Routes:**
- `/` - Home page with service pillars
- `/corporate-broadcast` - Corporate events service page
- `/studio-a` - Brand content studio page
- `/studio-b` - Kitchen and bar studio page
- `/work` - Case studies portfolio
- `/about` - Company information
- `/contact` - Lead capture form

**Admin Routes (Protected):**
- `/admin` - Dashboard overview
- `/admin/leads` - Lead management CRM
- `/admin/content` - Content management
- `/admin/analytics` - Analytics dashboard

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