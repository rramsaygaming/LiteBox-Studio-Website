import { Link } from "wouter";
import { PublicLayout } from "@/components/layout/public-layout";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import broadcastImage from "@assets/generated_images/corporate_broadcast_event.png";
import contentImage from "@assets/generated_images/brand_content_production_shoot.png";
import culinaryImage from "@assets/generated_images/culinary_activation_showcase.png";

export default function WhatWeDo() {
  return (
    <PublicLayout>
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl font-light tracking-wide" data-testid="text-whatwedo-heading">
              What We Do
            </h1>
            <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-2xl">
              Three areas of focus. All supported by a single integrated production environment.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="aspect-[4/3] rounded-sm overflow-hidden">
                <img
                  src={broadcastImage}
                  alt="Corporate event at The LiteBox"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-6">
                <h2 className="text-2xl font-light">Events</h2>
                <p className="text-muted-foreground font-light leading-relaxed">
                  A venue designed for corporate events with integrated broadcast capability. 
                  Town halls, product launches, panel discussions, and hybrid gatherings. 
                  Professional crew and equipment included.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground/70 font-light">
                  <li>Executive town halls and all-hands</li>
                  <li>Product launches and announcements</li>
                  <li>Panel discussions and investor presentations</li>
                  <li>Hybrid conferences and webinars</li>
                </ul>
                <Link href="/events">
                  <Button variant="ghost" className="gap-2 pl-0" data-testid="link-events">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 space-y-6">
                <h2 className="text-2xl font-light">Content Production</h2>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Production days designed for efficiency. Executive interviews, campaign footage, 
                  testimonials, and brand storytelling. Controlled environment with flexible 
                  configurations.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground/70 font-light">
                  <li>Executive and thought leadership video</li>
                  <li>Customer testimonials</li>
                  <li>Product and campaign shoots</li>
                  <li>Social content capture</li>
                </ul>
                <Link href="/content-production">
                  <Button variant="ghost" className="gap-2 pl-0" data-testid="link-content-production">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
              <div className="order-1 lg:order-2 aspect-[4/3] rounded-sm overflow-hidden">
                <img
                  src={contentImage}
                  alt="Content production at The LiteBox"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="aspect-[4/3] rounded-sm overflow-hidden">
                <img
                  src={culinaryImage}
                  alt="Culinary activation at The LiteBox"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-6">
                <h2 className="text-2xl font-light">Culinary Activations</h2>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Commercial kitchen and designed bar fully integrated with production capability. 
                  Chef collaborations, recipe content, cocktail development, and hospitality 
                  brand experiences.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground/70 font-light">
                  <li>Recipe and cooking content</li>
                  <li>Cocktail and spirits programming</li>
                  <li>Chef collaborations</li>
                  <li>Brand tasting experiences</li>
                </ul>
                <Link href="/culinary">
                  <Button variant="ghost" className="gap-2 pl-0" data-testid="link-culinary">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            <h2 className="text-xl font-light">Capabilities</h2>
            
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-16 gap-y-4 text-sm text-muted-foreground font-light">
              <p>Multi-camera production</p>
              <p>Live streaming</p>
              <p>Hybrid event support</p>
              <p>Post-production</p>
              <p>Lighting design</p>
              <p>Audio engineering</p>
              <p>Graphics and lower thirds</p>
              <p>Teleprompter</p>
              <p>Green room and hospitality</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h2 className="text-2xl font-light">Ready to get started?</h2>
          <p className="text-muted-foreground font-light">
            Schedule a walkthrough to see the space and discuss your project.
          </p>
          <Link href="/visit">
            <Button variant="outline" size="lg" data-testid="button-cta-main">
              Schedule a walkthrough
            </Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
