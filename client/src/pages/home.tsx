import { Link } from "wouter";
import { ArrowRight, Radio, Camera, ChefHat, Check, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PublicLayout } from "@/components/layout/public-layout";

const servicePillars = [
  {
    icon: Radio,
    title: "Corporate Broadcast & Events",
    description:
      "Multi-camera, professionally produced experiences for executive town halls, panels, product launches, and hybrid events that reach audiences everywhere.",
    href: "/corporate-broadcast",
    cta: "Learn More",
  },
  {
    icon: Camera,
    title: "Studio A — Brand Content",
    description:
      "A design-forward environment for interviews, campaigns, and executive video—bundled production and post-production for efficient content capture.",
    href: "/studio-a",
    cta: "Explore Studio A",
  },
  {
    icon: ChefHat,
    title: "Studio B — Kitchen + Bar",
    description:
      "A fully operating kitchen and bar integrated with production capability for food & beverage brands, tastings, and hospitality-forward activations.",
    href: "/studio-b",
    cta: "Explore Studio B",
  },
];

const useCases = [
  "Executive Town Halls",
  "Product Launches",
  "Brand Campaigns",
  "Internal Conferences",
  "Chef Collaborations",
  "Agency Productions",
];

const testimonials = [
  {
    quote:
      "The LiteBox transformed how we communicate with our global team. The production quality exceeded our expectations.",
    name: "Sarah Chen",
    title: "VP of Communications",
    company: "Fortune 500 Tech Company",
  },
  {
    quote:
      "Finally, a space that understands hospitality. Our brand content shoot felt effortless from start to finish.",
    name: "Marcus Webb",
    title: "Creative Director",
    company: "Leading Beverage Brand",
  },
];

export default function Home() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl">
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight"
              data-testid="text-hero-heading"
            >
              Create, Host, and Broadcast
              <span className="block text-primary mt-2">
                Premium Corporate Experiences
              </span>
            </h1>
            <p
              className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl"
              data-testid="text-hero-description"
            >
              The LiteBox is Hartford's hospitality-driven creative environment
              for corporate broadcast, brand production, and culinary
              activations. We deliver broadcast-ready experiences with
              operational ease.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact">
                <Button size="lg" className="text-base" data-testid="button-hero-walkthrough">
                  Schedule a Walkthrough
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base"
                  data-testid="button-hero-project"
                >
                  Plan a Project
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center pt-2">
            <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Service Pillars */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold">
              Three Ways to Create
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              From live broadcasts to brand content to culinary experiences,
              we provide the environment and expertise to bring your vision to
              life.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {servicePillars.map((service) => (
              <Card
                key={service.title}
                className="group relative overflow-visible border-0 bg-background shadow-sm"
                data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-md bg-primary/10 flex items-center justify-center mb-6">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link href={service.href}>
                    <Button variant="ghost" className="group/btn -ml-4">
                      {service.cta}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Studios Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Studio A */}
            <div className="order-2 lg:order-1">
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-md mb-4">
                Studio A
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold mb-4">
                Design-Forward Production Space
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                A controlled, beautifully designed environment built for
                efficient content capture. Perfect for interview days, campaign
                production, and executive video.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Full production and post-production support",
                  "Flexible lighting and backdrop configurations",
                  "Broadcast-quality audio and video",
                  "Comfortable green room and hospitality",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/studio-a">
                <Button data-testid="button-studio-a">
                  Explore Studio A
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="order-1 lg:order-2">
              <div className="aspect-[4/3] rounded-md bg-gradient-to-br from-muted to-accent/30 flex items-center justify-center">
                <Camera className="h-20 w-20 text-muted-foreground/30" />
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mt-20">
            {/* Studio B */}
            <div>
              <div className="aspect-[4/3] rounded-md bg-gradient-to-br from-muted to-accent/30 flex items-center justify-center">
                <ChefHat className="h-20 w-20 text-muted-foreground/30" />
              </div>
            </div>
            <div>
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-md mb-4">
                Studio B
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold mb-4">
                Kitchen + Bar Studio
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                A fully operating kitchen and bar integrated with production
                capability. The perfect environment for food & beverage brands,
                culinary content, and hospitality activations.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Commercial-grade kitchen equipment",
                  "Designed bar setup for beverage content",
                  "Multi-camera production integration",
                  "Perfect for tastings and chef collaborations",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/studio-b">
                <Button data-testid="button-studio-b">
                  Explore Studio B
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-semibold">
              Built For
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Corporate teams, agencies, and brands trust The LiteBox
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {useCases.map((useCase) => (
              <div
                key={useCase}
                className="px-5 py-2.5 bg-background rounded-md text-sm font-medium border"
                data-testid={`badge-usecase-${useCase.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {useCase}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="border-0 bg-card shadow-sm"
                data-testid={`card-testimonial-${index}`}
              >
                <CardContent className="p-8">
                  <Quote className="h-10 w-10 text-primary/30 mb-4" />
                  <p className="text-lg leading-relaxed mb-6">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.title}, {testimonial.company}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
            Ready to Create Something Exceptional?
          </h2>
          <p className="text-lg opacity-90 mb-10 max-w-2xl mx-auto">
            Let's talk about your next corporate broadcast, brand content day,
            or culinary activation. Our team is ready to help bring your vision
            to life.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button
                size="lg"
                variant="secondary"
                className="text-base"
                data-testid="button-cta-walkthrough"
              >
                Schedule a Walkthrough
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="text-base bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                data-testid="button-cta-project"
              >
                Plan a Project
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
