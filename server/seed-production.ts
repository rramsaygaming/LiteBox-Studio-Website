import { db } from "./db";
import { adminUsers, pages, pageTemplates } from "@shared/schema";
import { sql } from "drizzle-orm";

const initialTemplates = [
  {
    key: "home",
    name: "Home Page",
    description: "Full-screen hero with studios showcase and CTA",
    blocks: [
      { key: "hero", type: "hero", label: "Hero Section", order: 1, required: true },
      { key: "intro", type: "text", label: "Introduction Text", order: 2 },
      { key: "studios", type: "twoColumn", label: "Studios Showcase", order: 3 },
      { key: "cta", type: "cta", label: "Call to Action", order: 4 }
    ]
  },
  {
    key: "space",
    name: "Space/Facility Page",
    description: "Header with hero image and two-column studio cards with stats",
    blocks: [
      { key: "header", type: "header", label: "Page Header", order: 1, required: true },
      { key: "heroImage", type: "heroImage", label: "Featured Image", order: 2 },
      { key: "studios", type: "twoColumn", label: "Studios", order: 3 },
      { key: "stats", type: "stats", label: "Statistics", order: 4 }
    ]
  },
  {
    key: "whatwedo",
    name: "What We Do / Services Overview",
    description: "Service pillars with alternating layout, capabilities grid, and CTA",
    blocks: [
      { key: "header", type: "header", label: "Page Header", order: 1, required: true },
      { key: "services", type: "servicePillars", label: "Service Pillars", order: 2 },
      { key: "capabilities", type: "featureGrid", label: "Capabilities", order: 3 },
      { key: "cta", type: "cta", label: "Call to Action", order: 4 }
    ]
  },
  {
    key: "service",
    name: "Service Detail Page",
    description: "Full hero with overlay, intro text, image list, features, and CTA",
    blocks: [
      { key: "hero", type: "hero", label: "Hero Section", order: 1, required: true },
      { key: "intro", type: "text", label: "Introduction", order: 2 },
      { key: "details", type: "imageList", label: "Service Details", order: 3 },
      { key: "features", type: "featureGrid", label: "What's Included", order: 4 },
      { key: "cta", type: "cta", label: "Call to Action", order: 5 }
    ]
  },
  {
    key: "work",
    name: "Portfolio/Work Page",
    description: "Showcase of case studies and work samples",
    blocks: [
      { key: "header", type: "header", label: "Page Header", order: 1, required: true },
      { key: "intro", type: "text", label: "Introduction", order: 2 }
    ]
  },
  {
    key: "contact",
    name: "Contact/Visit Page",
    description: "Simple header with contact form focus",
    blocks: [
      { key: "header", type: "header", label: "Page Header", order: 1, required: true },
      { key: "intro", type: "text", label: "Introduction", order: 2 }
    ]
  }
];

const initialPages = [
  {
    id: "4dbea2b3-9b93-4da9-a060-d81d4569ff08",
    slug: "home",
    title: "Home",
    description: "The LiteBox - Hartford's premier hospitality-driven creative environment",
    heroImage: "",
    heroHeadline: "Where Content Meets Hospitality",
    heroSubheadline: "A broadcast studio, content production hub, and culinary experience space—all under one roof in Hartford, CT.",
    content: {
      blocks: {
        cta: { headline: "Hartford, Connecticut", buttonLink: "/visit", buttonText: "Visit the space" },
        hero: { image: "/assets/generated_images/cinematic_production_studio_interior.png", headline: "A place to produce, host, and broadcast." },
        intro: { paragraphs: ["Two distinct studios in Hartford, Connecticut. Designed with intention.", "Events. Content production. Culinary activations. Everything integrated. Nothing complicated."] },
        studios: {
          items: [
            { image: "/assets/generated_images/studio_a_broadcast_production_space.png", title: "Studio A", description: "A design-forward production environment for interviews, campaigns, executive video, and multi-camera broadcast." },
            { image: "/assets/generated_images/studio_b_kitchen_bar_studio.png", title: "Studio B", description: "Commercial kitchen and designed bar integrated with full production capability. For culinary content and hospitality activations." }
          ]
        }
      }
    },
    seoTitle: "",
    seoDescription: "",
    showInHeader: true,
    showInFooter: true,
    navOrder: 0,
    published: true,
    templateKey: "home"
  },
  {
    id: "b6bec7f5-ba2c-4c86-881a-3fc4400eba6e",
    slug: "space",
    title: "The Space",
    description: "Tour our studios and facilities at The LiteBox",
    heroImage: null,
    heroHeadline: "The Space",
    heroSubheadline: "Discover our state-of-the-art broadcast studio and versatile production spaces.",
    content: {
      blocks: {
        stats: { stats: [{ label: "square feet", value: "4,000" }, { label: "distinct studios", value: "2" }, { label: "integrated environment", value: "1" }] },
        header: { headline: "The Space", subheadline: "4,000 square feet of purpose-built production environment in Hartford, Connecticut. Two distinct studios designed for flexibility and efficiency." },
        studios: {
          items: [
            { image: "/assets/generated_images/studio_a_broadcast_production_space.png", title: "Studio A", features: ["Multi-camera production capability", "Professional lighting grid and systems", "Broadcast-quality audio isolation", "Green room and talent hospitality", "Real-time monitoring and playback", "Post-production support available"], description: "Our primary production space. Controlled lighting, flexible configurations, and everything needed for efficient, high-quality content capture. From executive interviews to full-scale brand campaigns." },
            { image: "/assets/generated_images/studio_b_kitchen_bar_studio.png", title: "Studio B", features: ["Commercial-grade kitchen equipment", "Designed bar with backbar display", "Full production integration", "Chef and mixologist collaborations", "Private tasting experiences", "Brand activation support"], description: "Commercial kitchen and designed bar fully integrated with production. Built for culinary content, chef collaborations, tasting experiences, and hospitality brand activations." }
          ]
        },
        heroImage: { alt: "The LiteBox production studio interior", image: "/assets/generated_images/cinematic_production_studio_interior.png" }
      }
    },
    seoTitle: null,
    seoDescription: null,
    showInHeader: true,
    showInFooter: true,
    navOrder: 1,
    published: true,
    templateKey: "space"
  },
  {
    id: "768c63f4-e51c-467a-9465-ffde760aa20d",
    slug: "what-we-do",
    title: "What We Do",
    description: "Our services - broadcast, content production, and culinary activations",
    heroImage: null,
    heroHeadline: "What We Do",
    heroSubheadline: "Premium broadcast, content production, and culinary activation services for corporate clients and brand teams.",
    content: {
      blocks: {
        cta: { headline: "Ready to get started?", buttonLink: "/visit", buttonText: "Schedule a walkthrough", subheadline: "Schedule a walkthrough to see the space and discuss your project." },
        header: { headline: "What We Do", subheadline: "Three areas of focus. All supported by a single integrated production environment." },
        services: {
          items: [
            { image: "/assets/generated_images/corporate_broadcast_event.png", title: "Events", linkUrl: "/events", features: ["Executive town halls and all-hands", "Product launches and announcements", "Panel discussions and investor presentations", "Hybrid conferences and webinars"], linkText: "Learn more", description: "A venue designed for corporate events with integrated broadcast capability. Town halls, product launches, panel discussions, and hybrid gatherings. Professional crew and equipment included." },
            { image: "/assets/generated_images/brand_content_production_shoot.png", title: "Content Production", linkUrl: "/content-production", features: ["Executive and thought leadership video", "Customer testimonials", "Product and campaign shoots", "Social content capture"], linkText: "Learn more", description: "Production days designed for efficiency. Executive interviews, campaign footage, testimonials, and brand storytelling. Controlled environment with flexible configurations." },
            { image: "/assets/generated_images/culinary_activation_showcase.png", title: "Culinary Activations", linkUrl: "/culinary", features: ["Recipe and cooking content", "Cocktail and spirits programming", "Chef collaborations", "Brand tasting experiences"], linkText: "Learn more", description: "Commercial kitchen and designed bar fully integrated with production capability. Chef collaborations, recipe content, cocktail development, and hospitality brand experiences." }
          ]
        },
        capabilities: { title: "Capabilities", columns: 3, features: ["Multi-camera production", "Live streaming", "Hybrid event support", "Post-production", "Lighting design", "Audio engineering", "Graphics and lower thirds", "Teleprompter", "Green room and hospitality"] }
      }
    },
    seoTitle: null,
    seoDescription: null,
    showInHeader: true,
    showInFooter: true,
    navOrder: 2,
    published: true,
    templateKey: "whatwedo"
  },
  {
    id: "00e7c910-f390-4a96-96a6-a3c8575afbd0",
    slug: "events",
    title: "Events",
    description: "Corporate broadcast and hybrid event services",
    heroImage: null,
    heroHeadline: "Corporate Broadcast & Hybrid Events",
    heroSubheadline: "Executive town halls, panels, product launches—delivered with broadcast precision and hospitality warmth.",
    content: {
      blocks: {
        cta: { headline: "Ready to host your event?", buttonLink: "/visit", buttonText: "Schedule a walkthrough", subheadline: "Schedule a walkthrough to see the space and discuss your needs." },
        hero: { image: "/assets/generated_images/cinematic_production_studio_interior.png", headline: "Events", subheadline: "A venue designed for corporate events, broadcasts, and hybrid gatherings." },
        intro: { paragraphs: ["The LiteBox provides a purpose-built environment for hosting corporate events with integrated broadcast capability. From intimate executive gatherings to large-scale hybrid productions."] },
        details: { image: "/assets/generated_images/corporate_broadcast_event.png", items: ["Executive town halls and all-hands meetings", "Product launches and announcements", "Panel discussions and fireside chats", "Investor presentations and earnings calls", "Hybrid conferences and webinars", "Training sessions and workshops"], title: "Event Types", imageAlt: "Corporate event at The LiteBox" },
        features: { title: "What's Included", columns: 2, features: ["Multi-camera production", "Live streaming to any platform", "Real-time graphics and lower thirds", "Professional lighting design", "Broadcast-quality audio", "Teleprompter support", "Green room and hospitality", "On-site production crew"] }
      }
    },
    seoTitle: null,
    seoDescription: null,
    showInHeader: true,
    showInFooter: true,
    navOrder: 3,
    published: true,
    templateKey: "service"
  },
  {
    id: "4928ef61-8270-47a7-930e-43cfbb21ac07",
    slug: "content-production",
    title: "Content Production",
    description: "Brand content and production day services",
    heroImage: null,
    heroHeadline: "Studio A: Brand Content & Production",
    heroSubheadline: "Interviews, campaigns, executive video—professional production with a welcoming environment.",
    content: {
      blocks: {
        cta: { headline: "Plan your production day", buttonLink: "/visit", buttonText: "Schedule a walkthrough", subheadline: "Schedule a walkthrough to see the space and discuss your project." },
        hero: { image: "/assets/generated_images/brand_content_production_shoot.png", headline: "Content Production", subheadline: "Studio days designed for efficiency and quality." },
        intro: { paragraphs: ["Production capability built for corporate teams and agencies. From executive interviews to full campaign shoots, we provide the environment, equipment, and crew to capture high-quality content efficiently."] },
        details: { image: "/assets/generated_images/studio_a_broadcast_production_space.png", items: ["Executive thought leadership video", "Customer testimonials and case studies", "Product and campaign shoots", "Social media content capture", "Training and educational video", "Podcast and interview series"], title: "Production Types", imageAlt: "Content production at The LiteBox" },
        features: { title: "Production Capabilities", columns: 2, features: ["Multi-camera setups", "Professional lighting systems", "Broadcast-quality audio", "Teleprompter support", "Real-time monitoring", "Same-day rough cuts available", "Post-production services", "On-site producer and crew"] }
      }
    },
    seoTitle: null,
    seoDescription: null,
    showInHeader: true,
    showInFooter: true,
    navOrder: 4,
    published: true,
    templateKey: "service"
  },
  {
    id: "d01e146d-ba0b-4cf3-b937-01bb8668dbac",
    slug: "culinary",
    title: "Culinary",
    description: "Kitchen and bar studio for culinary activations",
    heroImage: null,
    heroHeadline: "Studio B: Culinary & Hospitality Activations",
    heroSubheadline: "Our commercial kitchen and bar studio for food and beverage content, tastings, and brand experiences.",
    content: {
      blocks: {
        cta: { headline: "Plan your culinary activation", buttonLink: "/visit", buttonText: "Schedule a walkthrough", subheadline: "Schedule a walkthrough to see Studio B and discuss your project." },
        hero: { image: "/assets/generated_images/culinary_activation_showcase.png", headline: "Culinary Activations", subheadline: "Kitchen and bar studio with full production capability." },
        intro: { paragraphs: ["Studio B brings together a commercial kitchen, designed bar, and full production capability. Built for hospitality brands, culinary content, and tasting experiences with an audience."] },
        details: { image: "/assets/generated_images/studio_b_kitchen_bar_studio.png", items: ["Recipe and cooking content", "Cocktail and spirits programming", "Chef collaborations and demonstrations", "Brand tasting experiences", "Product launches for food and beverage", "Hospitality training content"], title: "Activation Types", imageAlt: "Culinary studio at The LiteBox" },
        features: { title: "Kitchen + Bar Features", columns: 2, features: ["Commercial-grade kitchen equipment", "Designed bar with backbar display", "Multiple camera angles", "Professional lighting for food", "In-studio dining capability", "Fully integrated with production", "Chef and mixologist partnerships", "Private event hosting"] }
      }
    },
    seoTitle: null,
    seoDescription: null,
    showInHeader: true,
    showInFooter: true,
    navOrder: 5,
    published: true,
    templateKey: "service"
  },
  {
    id: "0459d5e2-a667-43f9-866a-60843e2d6187",
    slug: "work",
    title: "Our Work",
    description: "Case studies and portfolio",
    heroImage: null,
    heroHeadline: "Our Work",
    heroSubheadline: "See how we've helped brands tell their stories through broadcast, content, and culinary experiences.",
    content: {
      blocks: {
        intro: { paragraphs: ["A collection of broadcasts, productions, and activations from The LiteBox."] },
        header: { headline: "Our Work", subheadline: "Selected projects from our studios." }
      }
    },
    seoTitle: null,
    seoDescription: null,
    showInHeader: false,
    showInFooter: false,
    navOrder: 6,
    published: true,
    templateKey: "work"
  },
  {
    id: "cf39ecc4-106a-4e7a-a3ae-b2385965bad7",
    slug: "visit",
    title: "Visit Us",
    description: "Contact and schedule a visit",
    heroImage: null,
    heroHeadline: "Visit The LiteBox",
    heroSubheadline: "Schedule a tour and see how we can bring your next project to life.",
    content: {
      blocks: {
        intro: { paragraphs: ["The LiteBox is located in Hartford, Connecticut. We welcome the opportunity to show you the space and learn about your upcoming project."] },
        header: { headline: "Visit Us", subheadline: "Schedule a walkthrough to see the space and discuss your project." }
      }
    },
    seoTitle: null,
    seoDescription: null,
    showInHeader: true,
    showInFooter: true,
    navOrder: 7,
    published: true,
    templateKey: "contact"
  }
];

const initialAdminUsers = [
  {
    id: "58e375ff-3f00-4d0b-9b0d-3b5a33a5960f",
    email: "admin@litebox.test",
    passwordHash: "$2b$12$JUWNxg7TOU/If2eL6XJY3.PbynVXnWBVK14i4hfAZMTX5ePK47956",
    name: "Test Admin",
    role: "admin" as const
  },
  {
    id: "5349a492-0b68-4ea1-be01-c3aaaae9983c",
    email: "hannahgant@gmail.com",
    passwordHash: "$2b$12$Cwpi5QklHvvGQ81CcR./3uquJs1t3Lae3fThQtBw5JbAzpTrOLZDq",
    name: "Hannah Gant",
    role: "admin" as const
  }
];

export async function seedProductionData() {
  try {
    // Check if data already exists
    const existingPages = await db.select().from(pages).limit(1);
    const existingAdmins = await db.select().from(adminUsers).limit(1);
    const existingTemplates = await db.select().from(pageTemplates).limit(1);

    console.log("[seed] Checking production database state...");

    // Always ensure templates exist (critical for CMS functionality)
    if (existingTemplates.length === 0) {
      console.log("[seed] Inserting page templates...");
      for (const template of initialTemplates) {
        await db.insert(pageTemplates).values(template as any).onConflictDoNothing();
      }
      console.log("[seed] Page templates inserted");
    } else {
      console.log("[seed] Page templates already exist");
    }

    // Insert admin users if none exist
    if (existingAdmins.length === 0) {
      console.log("[seed] Inserting admin users...");
      for (const user of initialAdminUsers) {
        await db.insert(adminUsers).values(user).onConflictDoNothing();
      }
      console.log("[seed] Admin users inserted");
    } else {
      console.log("[seed] Admin users already exist");
    }

    // Insert pages if none exist
    if (existingPages.length === 0) {
      console.log("[seed] Inserting pages...");
      for (const page of initialPages) {
        await db.insert(pages).values(page as any).onConflictDoNothing();
      }
      console.log("[seed] Pages inserted");
    } else {
      console.log("[seed] Pages already exist");
    }

    console.log("[seed] Production database seeding complete");
  } catch (error) {
    console.error("[seed] Error seeding production database:", error);
  }
}
