import { db } from "./db";
import {
  leads,
  caseStudies,
  testimonials,
  faqs,
} from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  // Seed sample leads
  const sampleLeads = [
    {
      name: "Sarah Chen",
      email: "sarah.chen@techcorp.com",
      company: "TechCorp Industries",
      phone: "(860) 555-0101",
      inquiryType: "broadcast" as const,
      stage: "new" as const,
      desiredDates: "Q1 2025",
      estimatedScale: "500 attendees",
      priorities: ["live_broadcast", "hospitality"],
      message: "We're looking to host our annual executive town hall. Need multi-camera production and global streaming capability.",
      source: "website",
    },
    {
      name: "Marcus Webb",
      email: "marcus.webb@beveragebrand.com",
      company: "Premium Spirits Co.",
      phone: "(860) 555-0102",
      inquiryType: "studio_b" as const,
      stage: "contacted" as const,
      desiredDates: "March 2025",
      estimatedScale: "2-day shoot",
      priorities: ["look_feel", "guidance"],
      message: "Interested in Studio B for a chef collaboration series. Would like to see the kitchen and bar setup.",
      source: "referral",
    },
    {
      name: "Jennifer Park",
      email: "jennifer.park@brandagency.com",
      company: "Creative Brand Agency",
      phone: "(860) 555-0103",
      inquiryType: "studio_a" as const,
      stage: "walkthrough_scheduled" as const,
      desiredDates: "February 2025",
      estimatedScale: "4 executive interviews",
      priorities: ["speed", "look_feel"],
      message: "Need to capture executive testimonials for a client campaign. Looking for a polished, professional environment.",
      source: "website",
    },
    {
      name: "David Thompson",
      email: "david.thompson@healthcare.com",
      company: "Healthcare Solutions Inc.",
      inquiryType: "broadcast" as const,
      stage: "proposal_sent" as const,
      desiredDates: "April 2025",
      estimatedScale: "Hybrid event - 100 in-room, 2000 virtual",
      priorities: ["live_broadcast", "hospitality", "guidance"],
      message: "Planning a product launch event with hybrid format. Need full production support.",
      source: "linkedin",
    },
    {
      name: "Emily Rodriguez",
      email: "emily.rodriguez@restaurant.com",
      company: "Culinary Concepts Group",
      phone: "(860) 555-0105",
      inquiryType: "studio_b" as const,
      stage: "won" as const,
      desiredDates: "January 2025",
      estimatedScale: "Recipe video series",
      priorities: ["look_feel", "speed"],
      message: "Creating content for our new restaurant launch. Loved the kitchen studio!",
      source: "instagram",
    },
  ];

  // Insert leads
  for (const lead of sampleLeads) {
    await db.insert(leads).values(lead).onConflictDoNothing();
  }
  console.log(`Seeded ${sampleLeads.length} leads`);

  // Seed case studies
  const sampleCaseStudies = [
    {
      title: "Global Town Hall Series",
      client: "Fortune 100 Technology Company",
      category: "broadcast" as const,
      description: "Quarterly executive broadcasts reaching 50,000+ employees across 40 countries with seamless multi-language support and interactive Q&A.",
      imageUrl: "",
      featured: true,
      published: true,
    },
    {
      title: "Brand Campaign Launch",
      client: "National Retail Brand",
      category: "content" as const,
      description: "Full-day content capture for seasonal campaign across digital and social channels. Over 50 assets delivered in 48 hours.",
      imageUrl: "",
      featured: true,
      published: true,
    },
    {
      title: "Chef Collaboration Series",
      client: "Premium Spirits Brand",
      category: "culinary" as const,
      description: "Four-part video series featuring renowned chefs and craft cocktail pairings. 10M+ organic views across platforms.",
      imageUrl: "",
      featured: true,
      published: true,
    },
    {
      title: "Product Launch Event",
      client: "Healthcare Technology Company",
      category: "broadcast" as const,
      description: "Hybrid event with 200 in-room attendees and 2,000+ virtual participants. Flawless execution with real-time engagement.",
      imageUrl: "",
      featured: false,
      published: true,
    },
    {
      title: "Executive Interview Series",
      client: "Financial Services Firm",
      category: "content" as const,
      description: "Leadership thought leadership content for investor relations and recruiting. Professional, polished, on-brand.",
      imageUrl: "",
      featured: false,
      published: true,
    },
    {
      title: "Brewery Tasting Launch",
      client: "Regional Craft Brewery",
      category: "culinary" as const,
      description: "Launch event and content capture for new seasonal product line. Combined production and sampling experience.",
      imageUrl: "",
      featured: false,
      published: true,
    },
  ];

  for (const study of sampleCaseStudies) {
    await db.insert(caseStudies).values(study).onConflictDoNothing();
  }
  console.log(`Seeded ${sampleCaseStudies.length} case studies`);

  // Seed testimonials
  const sampleTestimonials = [
    {
      name: "Sarah Chen",
      title: "VP of Communications",
      company: "Fortune 500 Tech Company",
      quote: "The LiteBox transformed how we communicate with our global team. The production quality exceeded our expectations, and the hospitality made our executives feel completely at ease.",
      imageUrl: "",
      featured: true,
      published: true,
    },
    {
      name: "Marcus Webb",
      title: "Creative Director",
      company: "Leading Beverage Brand",
      quote: "Finally, a space that understands hospitality. Our brand content shoot felt effortless from start to finish. The kitchen studio is unlike anything else in the region.",
      imageUrl: "",
      featured: true,
      published: true,
    },
    {
      name: "Jennifer Park",
      title: "Agency Producer",
      company: "Top 10 Creative Agency",
      quote: "We've used studios all over the country, and The LiteBox stands out for its combination of production capability and client experience. Our clients leave impressed every time.",
      imageUrl: "",
      featured: false,
      published: true,
    },
    {
      name: "David Thompson",
      title: "Head of Corporate Events",
      company: "Healthcare Leader",
      quote: "The hybrid event support was seamless. In-room attendees and virtual participants both had an excellent experience. We're already planning our next event with them.",
      imageUrl: "",
      featured: false,
      published: true,
    },
  ];

  for (const testimonial of sampleTestimonials) {
    await db.insert(testimonials).values(testimonial).onConflictDoNothing();
  }
  console.log(`Seeded ${sampleTestimonials.length} testimonials`);

  // Seed FAQs
  const sampleFaqs = [
    {
      question: "What types of events can you support?",
      answer: "We support a wide range of corporate events including executive town halls, product launches, panel discussions, training sessions, hybrid events, and more. Our multi-camera broadcast capability can handle everything from intimate interviews to large-scale global broadcasts.",
      category: "General",
      order: 1,
      published: true,
    },
    {
      question: "How far in advance should I book?",
      answer: "We recommend booking at least 4-6 weeks in advance for standard productions, and 8-12 weeks for larger events. However, we understand that timelines can be tight - contact us to discuss your specific needs and we'll do our best to accommodate.",
      category: "Booking",
      order: 2,
      published: true,
    },
    {
      question: "What's included in a content day at Studio A?",
      answer: "A content day includes full use of Studio A, professional lighting and audio setup, multi-camera production, an experienced crew, comfortable green room access, and post-production services. We provide everything you need for a successful shoot.",
      category: "Studio A",
      order: 3,
      published: true,
    },
    {
      question: "Can you accommodate dietary restrictions in Studio B?",
      answer: "Absolutely! Our commercial kitchen can accommodate a wide range of dietary requirements. Let us know in advance about any restrictions or preferences, and our team will work with you to ensure a great experience for everyone involved.",
      category: "Studio B",
      order: 4,
      published: true,
    },
    {
      question: "Do you offer virtual studio tours?",
      answer: "Yes! While we prefer in-person walkthroughs to give you the full experience, we can arrange virtual tours for clients who can't visit in person. Schedule a call with our team to set up a virtual tour.",
      category: "General",
      order: 5,
      published: true,
    },
    {
      question: "What streaming platforms do you support?",
      answer: "We can stream to virtually any platform including Zoom, Microsoft Teams, YouTube, Vimeo, Facebook, LinkedIn, and custom RTMP destinations. We also support simultaneous multi-platform streaming for maximum reach.",
      category: "Technical",
      order: 6,
      published: true,
    },
  ];

  for (const faq of sampleFaqs) {
    await db.insert(faqs).values(faq).onConflictDoNothing();
  }
  console.log(`Seeded ${sampleFaqs.length} FAQs`);

  console.log("Seeding complete!");
}

seed()
  .catch(console.error)
  .finally(() => process.exit(0));
