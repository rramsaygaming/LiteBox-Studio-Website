import { Link } from "wouter";
import { PublicLayout } from "@/components/layout/public-layout";
import { Button } from "@/components/ui/button";
import contentImage from "@assets/generated_images/brand_content_production_shoot.png";
import studioAImage from "@assets/generated_images/studio_a_broadcast_production_space.png";

export default function ContentProduction() {
  return (
    <PublicLayout>
      <section className="relative min-h-[70vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${studioAImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

        <div className="relative z-10 text-center px-6 max-w-3xl animate-fade-in">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-white/90 tracking-wide leading-relaxed"
            data-testid="text-content-heading"
          >
            Content Production
          </h1>
          <p className="mt-6 text-lg text-white/70 font-light max-w-xl mx-auto">
            A controlled environment for efficient, high-quality content capture.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <p className="text-xl font-light text-muted-foreground leading-relaxed">
              Studio A is designed for production days. Flexible configurations, 
              professional lighting, and everything needed to capture content efficiently. 
              From executive interviews to full campaign shoots.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-2xl font-light">Production Types</h2>
              <ul className="space-y-4 text-muted-foreground font-light">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Executive and thought leadership video</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Customer testimonials and case studies</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Product and campaign photography</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Social media content capture</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Brand storytelling and documentaries</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Interview series and podcasts</span>
                </li>
              </ul>
            </div>
            <div className="aspect-[4/3] rounded-sm overflow-hidden">
              <img
                src={contentImage}
                alt="Content production at The LiteBox"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-light mb-12">Studio Features</h2>
          <div className="grid sm:grid-cols-2 gap-x-16 gap-y-6 text-muted-foreground font-light">
            <div className="space-y-4">
              <p>Professional lighting grid</p>
              <p>Flexible set configurations</p>
              <p>Broadcast-quality audio isolation</p>
              <p>Multi-camera capability</p>
            </div>
            <div className="space-y-4">
              <p>Real-time monitoring</p>
              <p>Teleprompter support</p>
              <p>Green room and hospitality</p>
              <p>Post-production available</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h2 className="text-2xl font-light">Plan your production day</h2>
          <p className="text-muted-foreground font-light">
            See the studio and discuss your project requirements.
          </p>
          <Link href="/visit">
            <Button variant="outline" size="lg" data-testid="button-cta-content">
              Schedule a walkthrough
            </Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
