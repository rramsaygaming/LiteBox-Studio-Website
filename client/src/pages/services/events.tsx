import { Link } from "wouter";
import { PublicLayout } from "@/components/layout/public-layout";
import { Button } from "@/components/ui/button";
import broadcastImage from "@assets/generated_images/corporate_broadcast_event.png";
import heroImage from "@assets/generated_images/cinematic_production_studio_interior.png";

export default function Events() {
  return (
    <PublicLayout>
      <section className="relative min-h-[70vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

        <div className="relative z-10 text-center px-6 max-w-3xl animate-fade-in">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-white/90 tracking-wide leading-relaxed"
            data-testid="text-events-heading"
          >
            Events
          </h1>
          <p className="mt-6 text-lg text-white/70 font-light max-w-xl mx-auto">
            A venue designed for corporate events, broadcasts, and hybrid gatherings.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <p className="text-xl font-light text-muted-foreground leading-relaxed">
              The LiteBox provides a purpose-built environment for hosting corporate events 
              with integrated broadcast capability. From intimate executive gatherings to 
              large-scale hybrid productions.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="aspect-[4/3] rounded-sm overflow-hidden">
              <img
                src={broadcastImage}
                alt="Corporate event at The LiteBox"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-2xl font-light">Event Types</h2>
              <ul className="space-y-4 text-muted-foreground font-light">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Executive town halls and all-hands meetings</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Product launches and announcements</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Panel discussions and fireside chats</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Investor presentations and earnings calls</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Hybrid conferences and webinars</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Training sessions and workshops</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-light mb-12">What's Included</h2>
          <div className="grid sm:grid-cols-2 gap-x-16 gap-y-6 text-muted-foreground font-light">
            <div className="space-y-4">
              <p>Multi-camera production</p>
              <p>Live streaming to any platform</p>
              <p>Real-time graphics and lower thirds</p>
              <p>Professional lighting design</p>
            </div>
            <div className="space-y-4">
              <p>Broadcast-quality audio</p>
              <p>Teleprompter support</p>
              <p>Green room and hospitality</p>
              <p>On-site production crew</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h2 className="text-2xl font-light">Ready to host your event?</h2>
          <p className="text-muted-foreground font-light">
            Schedule a walkthrough to see the space and discuss your needs.
          </p>
          <Link href="/visit">
            <Button variant="outline" size="lg" data-testid="button-cta-events">
              Schedule a walkthrough
            </Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
