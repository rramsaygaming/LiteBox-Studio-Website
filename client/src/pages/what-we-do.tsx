import { PublicLayout } from "@/components/layout/public-layout";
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
          <div className="space-y-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="aspect-[4/3] rounded-sm overflow-hidden">
                <img
                  src={broadcastImage}
                  alt="Corporate broadcast event"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-light">Corporate Broadcast</h2>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Multi-camera production for executive town halls, investor meetings, 
                  panel discussions, and hybrid events. Live streaming to any platform 
                  with real-time graphics and monitoring. Professional crew and broadcast-quality 
                  equipment included.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground/70 font-light pt-2">
                  <li>Town halls and all-hands meetings</li>
                  <li>Product launches and announcements</li>
                  <li>Panel discussions and fireside chats</li>
                  <li>Investor presentations</li>
                </ul>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 space-y-4">
                <h2 className="text-2xl font-light">Brand Content</h2>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Production days designed for efficiency. Executive interviews, campaign footage, 
                  testimonials, and brand storytelling. Controlled environment with flexible 
                  configurations. Post-production support available.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground/70 font-light pt-2">
                  <li>Executive and thought leadership video</li>
                  <li>Customer testimonials</li>
                  <li>Product and campaign shoots</li>
                  <li>Social content capture</li>
                </ul>
              </div>
              <div className="order-1 lg:order-2 aspect-[4/3] rounded-sm overflow-hidden">
                <img
                  src={contentImage}
                  alt="Brand content production"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="aspect-[4/3] rounded-sm overflow-hidden">
                <img
                  src={culinaryImage}
                  alt="Culinary activation"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-light">Culinary Activations</h2>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Commercial kitchen and designed bar fully integrated with production capability. 
                  Chef collaborations, recipe content, cocktail development. Private tastings 
                  and hospitality brand experiences with content capture built in.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground/70 font-light pt-2">
                  <li>Recipe and cooking content</li>
                  <li>Cocktail and spirits programming</li>
                  <li>Chef collaborations</li>
                  <li>Brand tasting experiences</li>
                </ul>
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
    </PublicLayout>
  );
}
