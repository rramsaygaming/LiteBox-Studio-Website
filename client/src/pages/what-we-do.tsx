import { PublicLayout } from "@/components/layout/public-layout";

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
              Corporate events. Brand content. Live broadcast.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-16">
            <div className="space-y-4">
              <h2 className="text-xl font-light">Corporate Broadcast</h2>
              <p className="text-muted-foreground font-light leading-relaxed">
                Multi-camera production for executive town halls, panels, and
                hybrid events. Live streaming to any platform. Professional
                crew and equipment included.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-light">Brand Content</h2>
              <p className="text-muted-foreground font-light leading-relaxed">
                Interview days and campaign production. Executive video and
                testimonials. Efficient capture with post-production support.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-light">Culinary Activations</h2>
              <p className="text-muted-foreground font-light leading-relaxed">
                Kitchen and bar integrated with production. Chef collaborations
                and recipe content. Tastings and hospitality experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            <h2 className="text-xl font-light">Capabilities</h2>
            
            <div className="grid sm:grid-cols-2 gap-x-16 gap-y-4 text-sm text-muted-foreground font-light">
              <p>Multi-camera production</p>
              <p>Live streaming</p>
              <p>Hybrid event support</p>
              <p>Post-production</p>
              <p>Lighting design</p>
              <p>Audio engineering</p>
              <p>Graphics and lower thirds</p>
              <p>Studio and location</p>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
