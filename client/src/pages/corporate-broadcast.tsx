import { Link } from "wouter";
import {
  ArrowRight,
  Radio,
  Users,
  Video,
  Globe,
  Check,
  Mic2,
  Monitor,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PublicLayout } from "@/components/layout/public-layout";

const eventTypes = [
  {
    icon: Users,
    title: "Executive Town Halls",
    description:
      "Connect leadership with teams across the globe through polished, professionally produced broadcasts.",
  },
  {
    icon: Mic2,
    title: "Panels & Talks",
    description:
      "Multi-camera coverage for thought leadership content, internal conferences, and industry discussions.",
  },
  {
    icon: Monitor,
    title: "Product Launches",
    description:
      "Create impact with broadcast-ready announcements that reach your audience wherever they are.",
  },
  {
    icon: Globe,
    title: "Hybrid Events",
    description:
      "Seamlessly blend in-room experiences with live broadcast for maximum audience reach.",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Initial Conversation",
    description:
      "Share your vision, goals, and audience. We'll discuss formats, technical requirements, and creative direction.",
  },
  {
    step: "02",
    title: "Walkthrough & Planning",
    description:
      "Tour the space, meet the team, and map out your event logistics with our production experts.",
  },
  {
    step: "03",
    title: "Pre-Production",
    description:
      "We handle technical setup, run-of-show development, graphics, and all broadcast preparation.",
  },
  {
    step: "04",
    title: "Execute & Deliver",
    description:
      "Your event goes live with our team managing every detail. Post-event, receive polished recordings and highlights.",
  },
];

const capabilities = [
  "Multi-camera live production",
  "Professional lighting design",
  "Broadcast-quality audio",
  "Live streaming to any platform",
  "Graphics and lower thirds",
  "Teleprompter support",
  "Recording and archival",
  "Real-time switching and mixing",
  "Audience Q&A integration",
  "Comfortable green room",
];

export default function CorporateBroadcast() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-md mb-6">
              <Radio className="h-4 w-4" />
              Corporate Broadcast & Events
            </div>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight"
              data-testid="text-page-heading"
            >
              Broadcast-Ready
              <span className="block">Corporate Experiences</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed">
              From executive town halls to hybrid events, we deliver polished,
              multi-camera productions that connect your message with audiences
              worldwide.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact">
                <Button size="lg" className="text-base" data-testid="button-talk-event">
                  Talk Through an Event
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/work">
                <Button size="lg" variant="outline" className="text-base">
                  See Our Work
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold">
              Events We Support
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether you're addressing your organization or launching to the
              world, we have the expertise to deliver.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {eventTypes.map((type) => (
              <Card
                key={type.title}
                className="border-0 bg-background shadow-sm"
                data-testid={`card-event-${type.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                    <type.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{type.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {type.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold">How It Works</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              From first conversation to final delivery, we guide you through
              every step.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <div key={step.step} className="relative" data-testid={`step-${index + 1}`}>
                <div className="text-5xl font-bold text-primary/10 mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full">
                    <ArrowRight className="h-6 w-6 text-muted-foreground/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
                Production Capabilities
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Our broadcast facility is equipped with everything needed to
                produce world-class corporate events. Focus on your message—we
                handle the rest.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {capabilities.map((capability) => (
                  <div
                    key={capability}
                    className="flex items-center gap-3 text-sm"
                  >
                    <Check className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>{capability}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="aspect-video rounded-md bg-gradient-to-br from-muted to-accent/30 flex items-center justify-center">
              <Video className="h-16 w-16 text-muted-foreground/30" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
            Let's Talk About Your Event
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Whether you have a fully planned event or just an idea, we're ready
            to help shape it into something exceptional.
          </p>
          <Link href="/contact">
            <Button size="lg" className="text-base" data-testid="button-cta-event">
              Talk Through an Event
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
