import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Radio, Camera, ChefHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PublicLayout } from "@/components/layout/public-layout";

type Category = "all" | "broadcast" | "content" | "culinary";

const categories: { value: Category; label: string }[] = [
  { value: "all", label: "All Work" },
  { value: "broadcast", label: "Broadcast" },
  { value: "content", label: "Content" },
  { value: "culinary", label: "Culinary" },
];

const caseStudies = [
  {
    id: "1",
    title: "Global Town Hall Series",
    client: "Fortune 100 Technology Company",
    category: "broadcast" as const,
    description:
      "Quarterly executive broadcasts reaching 50,000+ employees across 40 countries.",
    icon: Radio,
  },
  {
    id: "2",
    title: "Brand Campaign Launch",
    client: "National Retail Brand",
    category: "content" as const,
    description:
      "Full-day content capture for seasonal campaign across digital and social channels.",
    icon: Camera,
  },
  {
    id: "3",
    title: "Chef Collaboration Series",
    client: "Premium Spirits Brand",
    category: "culinary" as const,
    description:
      "Four-part video series featuring renowned chefs and craft cocktail pairings.",
    icon: ChefHat,
  },
  {
    id: "4",
    title: "Product Launch Event",
    client: "Healthcare Technology Company",
    category: "broadcast" as const,
    description:
      "Hybrid event with 200 in-room attendees and 2,000+ virtual participants.",
    icon: Radio,
  },
  {
    id: "5",
    title: "Executive Interview Series",
    client: "Financial Services Firm",
    category: "content" as const,
    description:
      "Leadership thought leadership content for investor relations and recruiting.",
    icon: Camera,
  },
  {
    id: "6",
    title: "Tasting Experience",
    client: "Regional Brewery",
    category: "culinary" as const,
    description:
      "Launch event and content capture for new seasonal product line.",
    icon: ChefHat,
  },
];

export default function Work() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredStudies =
    activeCategory === "all"
      ? caseStudies
      : caseStudies.filter((study) => study.category === activeCategory);

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight"
              data-testid="text-page-heading"
            >
              Our Work
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed">
              From global broadcasts to intimate culinary experiences, explore
              how we help brands and organizations create exceptional content.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-12 bg-card border-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={activeCategory === category.value ? "default" : "ghost"}
                onClick={() => setActiveCategory(category.value)}
                data-testid={`button-filter-${category.value}`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStudies.map((study) => (
              <Card
                key={study.id}
                className="group border-0 bg-card shadow-sm overflow-visible hover-elevate"
                data-testid={`card-case-study-${study.id}`}
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-muted to-accent/30 flex items-center justify-center rounded-t-md">
                  <study.icon className="h-12 w-12 text-muted-foreground/30" />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-block px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded capitalize">
                      {study.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{study.title}</h3>
                  <p className="text-sm text-muted-foreground mb-1">
                    {study.client}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {study.description}
                  </p>
                  <Button variant="ghost" className="-ml-4 group/btn">
                    View Case Study
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-card border-t">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
            Ready to Create Your Story?
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Let's talk about how we can help bring your next project to life.
          </p>
          <Link href="/contact">
            <Button size="lg" className="text-base" data-testid="button-cta-contact">
              Start a Conversation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
