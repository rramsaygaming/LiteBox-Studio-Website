import { Link } from "wouter";
import {
  ArrowRight,
  ChefHat,
  Check,
  Wine,
  Utensils,
  Camera,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PublicLayout } from "@/components/layout/public-layout";

const bestFor = [
  "Food & beverage brand content",
  "Recipe and cooking videos",
  "Chef collaborations and interviews",
  "Tasting events and activations",
  "Hospitality training content",
  "Product launches for F&B brands",
];

const features = [
  {
    icon: Utensils,
    title: "Commercial Kitchen",
    description:
      "Fully equipped commercial-grade kitchen with professional appliances and prep space.",
  },
  {
    icon: Wine,
    title: "Designed Bar Setup",
    description:
      "Beautiful bar environment for beverage content, cocktail creation, and tasting shoots.",
  },
  {
    icon: Camera,
    title: "Production Integration",
    description:
      "Multi-camera capability seamlessly integrated with the culinary space.",
  },
  {
    icon: Users,
    title: "Event Capability",
    description:
      "Host tastings, activations, and intimate events with full production support.",
  },
];

const kitchenFeatures = [
  "Commercial range and oven",
  "Professional ventilation",
  "Multiple prep stations",
  "Refrigeration and storage",
  "Professional cookware",
  "Plating and styling area",
];

const barFeatures = [
  "Full bar setup",
  "Ice and cocktail equipment",
  "Glassware selection",
  "Beverage display area",
  "Background styling",
  "Lighting for product shots",
];

export default function StudioB() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-md mb-6">
                <ChefHat className="h-4 w-4" />
                Studio B
              </div>
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight"
                data-testid="text-page-heading"
              >
                Kitchen + Bar
                <span className="block">Studio</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed">
                A fully operating kitchen and bar integrated with production
                capability. Perfect for food & beverage brands, culinary
                content, and hospitality activations.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/contact">
                  <Button size="lg" className="text-base" data-testid="button-explore-studio">
                    Explore Studio B
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/work">
                  <Button size="lg" variant="outline" className="text-base">
                    View Examples
                  </Button>
                </Link>
              </div>
            </div>
            <div className="aspect-[4/3] rounded-md bg-gradient-to-br from-muted to-accent/30 flex items-center justify-center">
              <ChefHat className="h-20 w-20 text-muted-foreground/30" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold">
              Hospitality Meets Production
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Studio B uniquely combines culinary capability with broadcast-ready
              production.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="border-0 bg-background shadow-sm"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Kitchen & Bar Details */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Kitchen */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                  <Utensils className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">The Kitchen</h3>
              </div>
              <div className="aspect-video rounded-md bg-gradient-to-br from-muted to-accent/30 flex items-center justify-center mb-6">
                <Utensils className="h-12 w-12 text-muted-foreground/30" />
              </div>
              <ul className="grid grid-cols-2 gap-3">
                {kitchenFeatures.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bar */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                  <Wine className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">The Bar</h3>
              </div>
              <div className="aspect-video rounded-md bg-gradient-to-br from-muted to-accent/30 flex items-center justify-center mb-6">
                <Wine className="h-12 w-12 text-muted-foreground/30" />
              </div>
              <ul className="grid grid-cols-2 gap-3">
                {barFeatures.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Best For */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-[4/3] rounded-md bg-gradient-to-br from-muted to-accent/30 flex items-center justify-center order-2 lg:order-1">
              <ChefHat className="h-16 w-16 text-muted-foreground/30" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
                Best For
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Studio B is designed for brands that understand the power of
                culinary content and hospitality experiences.
              </p>
              <ul className="space-y-4">
                {bestFor.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
            Ready to Explore Studio B?
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Let us show you how our kitchen and bar studio can bring your
            culinary content to life.
          </p>
          <Link href="/contact">
            <Button size="lg" className="text-base" data-testid="button-cta-studio">
              Explore Studio B
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
