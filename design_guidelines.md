# Design Guidelines for The LiteBox

## Design Approach
**Selected Approach:** Reference-Based (Airbnb's hospitality warmth + Linear's precision + Stripe's confidence)

**Rationale:** The LiteBox requires a sophisticated balance—corporate credibility with hospitality warmth. Drawing from Airbnb's welcoming visual language, Linear's clarity for service communication, and Stripe's understated confidence for high-value B2B positioning.

## Core Design Elements

### Typography
- **Primary Font:** Inter (via Google Fonts) - clean, modern, professional
- **Headings:** 
  - H1: 3.5rem (desktop) / 2.5rem (mobile), weight 600, tight leading
  - H2: 2.5rem (desktop) / 2rem (mobile), weight 600
  - H3: 1.75rem, weight 500
- **Body:** 1.125rem base (18px), weight 400, leading-relaxed
- **Small Text:** 0.875rem for captions, metadata

### Layout System
**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32 for consistency
- Section padding: py-20 (desktop), py-12 (mobile)
- Component spacing: gap-8 between major elements, gap-4 for related items
- Container: max-w-7xl for full sections, max-w-4xl for text content

### Component Library

**Navigation:**
- Fixed header with blur backdrop, minimal height
- Logo left, main nav center (Home, Services dropdown, Work, About, Contact)
- Primary CTA right: "Schedule a Walkthrough" with subtle glow effect
- Mobile: slide-out drawer with large touch targets

**Hero Sections:**
- Full-width immersive imagery (80vh minimum)
- Large, bold headline with warm supporting subtext
- Dual CTAs with glass-morphism backgrounds on blurred image
- Subtle scroll indicator

**Service Pillar Cards:**
- Three-column grid (desktop), stacked (mobile)
- Each card: large icon/symbol, heading, 2-3 sentence description, dedicated CTA
- Generous whitespace, subtle hover elevation

**Studio Showcases:**
- Side-by-side layout: 50/50 split image + content
- Alternating orientation per studio
- Large, high-quality photography showing the space
- Detailed capability list with checkmarks

**Case Studies Grid:**
- Masonry-style grid with varied card heights
- Filter tabs above (All, Broadcast, Content, Culinary)
- Each card: project image, client name, project type, brief description
- Hover reveals "View Case Study" overlay

**Inquiry Form:**
- Single-column, conversational flow
- Large input fields with clear labels
- Multi-step appearance using conditional reveals
- Warm confirmation message after submission

**Footer:**
- Three-column layout: Company info, Quick links, Contact details
- Newsletter signup with inline form
- Social links as icon-only buttons
- Subtle top border separation

**Admin Dashboard:**
- Sidebar navigation with clear iconography
- Cards-based metrics display
- Data tables with search, filter, sort functionality
- Modal overlays for detailed views and editing

## Images

**Hero Image (Homepage):**
High-quality photograph showing Studio A or hybrid event setup in action—warmly lit, showing professional equipment and designed space without being gear-focused. Should convey activity and sophistication.

**Service Pillar Images:**
- Corporate Broadcast: Multi-camera setup during live event, showing both production and attendee experience
- Studio A: Clean, designed space mid-production with talent and crew
- Studio B: Beautiful overhead of kitchen/bar with production elements visible

**Studio Detail Pages:**
- 6-8 images per studio showing different angles, configurations, and use cases
- Mix of empty space shots and in-use scenarios

**Case Study Images:**
- Hero image per case study (final deliverable or key moment)
- 3-5 supporting images showing process and results
- Client logos where applicable

**About Page:**
- Facility exterior or striking architectural detail
- Candid team photo showing hospitality approach

## Key Interactions

**Minimal Animations:**
- Subtle fade-in on scroll for section reveals
- Smooth hover state transitions (0.2s ease)
- Form field focus states with gentle glow
- NO complex scroll-triggered animations

**Navigation Behavior:**
- Services dropdown reveals three pillars on hover
- Sticky header shrinks slightly on scroll
- Mobile menu slides in from right

## Accessibility
- WCAG AA contrast ratios maintained
- All interactive elements keyboard navigable
- Form inputs have associated labels and error states
- Focus indicators clearly visible
- Alt text for all meaningful images