import { Link } from "wouter";
import { ArrowRight, MapPin, Award, Users, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PublicLayout } from "@/components/layout/public-layout";

const values = [
  {
    icon: Sparkles,
    title: "Design-Forward",
    description:
      "Every space, every setup, every detail is intentionally designed to elevate your content and events.",
  },
  {
    icon: Users,
    title: "Hospitality-First",
    description:
      "We treat every client like a guest. Your experience from first call to final delivery should be seamless.",
  },
  {
    icon: Award,
    title: "Excellence in Execution",
    description:
      "Broadcast-quality production with the reliability and professionalism your brand deserves.",
  },
];

const stats = [
  { value: "500+", label: "Productions Completed" },
  { value: "50+", label: "Corporate Partners" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support Available" },
];

export default function About() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight"
                data-testid="text-page-heading"
              >
                A Different Kind of
                <span className="block">Creative Environment</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed">
                The LiteBox is Hartford's premier destination for corporate
                broadcast, brand production, and culinary content—designed from
                the ground up for hospitality and excellence.
              </p>
            </div>
            <div className="aspect-[4/3] rounded-md bg-gradient-to-br from-muted to-accent/30 flex items-center justify-center">
              <MapPin className="h-20 w-20 text-muted-foreground/30" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
              Our Approach
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe that exceptional content starts with an exceptional
              environment. That's why we built The LiteBox to be more than a
              production facility—it's a hospitality-driven creative
              environment where every detail is designed to support your
              success.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mt-4">
              From the moment you walk through our doors, you'll experience a
              different approach: one focused on your outcomes, your comfort,
              and your vision.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value) => (
              <Card
                key={value.title}
                className="border-0 bg-background shadow-sm"
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-md bg-primary/10 flex items-center justify-center mb-6">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 text-primary mb-4">
                <MapPin className="h-5 w-5" />
                <span className="font-medium">Hartford, Connecticut</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
                Centrally Located
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Conveniently positioned in Hartford, CT, The LiteBox is easily
                accessible from New York, Boston, and throughout the Northeast.
                Our location offers a unique combination of accessibility and
                value.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  2 hours from New York City
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  1.5 hours from Boston
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Minutes from Bradley International Airport
                </li>
              </ul>
            </div>
            <div className="aspect-[4/3] rounded-md bg-gradient-to-br from-muted to-accent/30 flex items-center justify-center">
              <MapPin className="h-16 w-16 text-muted-foreground/30" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
            Experience The LiteBox
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            The best way to understand what we offer is to see it for yourself.
            Schedule a walkthrough and experience our hospitality firsthand.
          </p>
          <Link href="/contact">
            <Button size="lg" className="text-base" data-testid="button-cta-walkthrough">
              Schedule a Walkthrough
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
