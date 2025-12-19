import { Link } from "wouter";
import { ArrowRight, Camera, Check, Palette, Clock, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PublicLayout } from "@/components/layout/public-layout";

const bestFor = [
  "Executive interviews and testimonials",
  "Brand campaign capture",
  "Product photography and video",
  "Podcast and content series",
  "Training and educational content",
  "Corporate headshots and portraits",
];

const features = [
  {
    icon: Palette,
    title: "Design-Forward Environment",
    description:
      "Thoughtfully designed space with flexible backdrops and lighting configurations.",
  },
  {
    icon: Clock,
    title: "Bundled Production",
    description:
      "Full-day content capture with post-production included—not hourly, not piecemeal.",
  },
  {
    icon: Headphones,
    title: "Broadcast-Quality Output",
    description:
      "Professional audio, lighting, and video for content that represents your brand well.",
  },
  {
    icon: Camera,
    title: "Complete Crew Support",
    description:
      "Experienced team handles setup, operation, and direction so you can focus on content.",
  },
];

const included = [
  "Professional lighting package",
  "Multiple camera angles",
  "Broadcast-quality audio",
  "Teleprompter available",
  "Comfortable green room",
  "Hair and makeup space",
  "Full post-production",
  "Same-day rough cuts available",
];

export default function StudioA() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-md mb-6">
                <Camera className="h-4 w-4" />
                Studio A
              </div>
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight"
                data-testid="text-page-heading"
              >
                Brand Content &
                <span className="block">Production Days</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed">
                A controlled, design-forward environment for efficient content
                capture. Bundled production and post-production for brands and
                agencies.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/contact">
                  <Button size="lg" className="text-base" data-testid="button-plan-content">
                    Plan a Content Day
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
              <Camera className="h-20 w-20 text-muted-foreground/30" />
            </div>
          </div>
        </div>
      </section>

      {/* Best For */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
                Best For
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Studio A is purpose-built for brands and agencies who need
                high-quality content without the complexity of managing a
                production.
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
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature) => (
                <Card
                  key={feature.title}
                  className="border-0 bg-background shadow-sm"
                >
                  <CardContent className="p-6">
                    <feature.icon className="h-8 w-8 text-primary mb-4" />
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold">
              What's Included
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need for a successful content day, bundled for
              simplicity.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="grid sm:grid-cols-2 gap-4">
              {included.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 p-4 bg-card rounded-md border"
                >
                  <Check className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Placeholder */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-semibold">The Space</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-md bg-gradient-to-br from-muted to-accent/20 flex items-center justify-center"
              >
                <Camera className="h-10 w-10 text-muted-foreground/20" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
            Ready to Plan Your Content Day?
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Tell us about your project and we'll help you plan an efficient,
            stress-free content capture.
          </p>
          <Link href="/contact">
            <Button size="lg" className="text-base" data-testid="button-cta-content">
              Plan a Content Day
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
