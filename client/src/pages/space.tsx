import { PublicLayout } from "@/components/layout/public-layout";
import heroImage from "@assets/generated_images/cinematic_production_studio_interior.png";
import studioAImage from "@assets/generated_images/studio_a_broadcast_production_space.png";
import studioBImage from "@assets/generated_images/studio_b_kitchen_bar_studio.png";

export default function Space() {
  return (
    <PublicLayout>
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl font-light tracking-wide" data-testid="text-space-heading">
              The Space
            </h1>
            <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-2xl">
              4,000 square feet of purpose-built production environment in Hartford, Connecticut. 
              Two distinct studios designed for flexibility and efficiency.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-24 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="aspect-[16/9] rounded-sm overflow-hidden mb-6">
            <img
              src={heroImage}
              alt="The LiteBox production studio interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-light mb-4">Studio A</h2>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Our primary production space. Controlled lighting, flexible configurations, 
                  and everything needed for efficient, high-quality content capture. From 
                  executive interviews to full-scale brand campaigns.
                </p>
              </div>

              <div className="aspect-[4/3] rounded-sm overflow-hidden">
                <img
                  src={studioAImage}
                  alt="Studio A broadcast production space"
                  className="w-full h-full object-cover"
                />
              </div>

              <ul className="space-y-3 text-sm text-muted-foreground font-light">
                <li>Multi-camera production capability</li>
                <li>Professional lighting grid and systems</li>
                <li>Broadcast-quality audio isolation</li>
                <li>Green room and talent hospitality</li>
                <li>Real-time monitoring and playback</li>
                <li>Post-production support available</li>
              </ul>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-light mb-4">Studio B</h2>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Commercial kitchen and designed bar fully integrated with production. 
                  Built for culinary content, chef collaborations, tasting experiences, 
                  and hospitality brand activations.
                </p>
              </div>

              <div className="aspect-[4/3] rounded-sm overflow-hidden">
                <img
                  src={studioBImage}
                  alt="Studio B kitchen and bar studio"
                  className="w-full h-full object-cover"
                />
              </div>

              <ul className="space-y-3 text-sm text-muted-foreground font-light">
                <li>Commercial-grade kitchen equipment</li>
                <li>Designed bar with backbar display</li>
                <li>Full production integration</li>
                <li>Chef and mixologist collaborations</li>
                <li>Private tasting experiences</li>
                <li>Brand activation support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-12 text-center">
            <div className="space-y-2">
              <p className="text-3xl font-light">4,000</p>
              <p className="text-sm text-muted-foreground font-light">
                square feet
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-light">2</p>
              <p className="text-sm text-muted-foreground font-light">
                distinct studios
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-light">1</p>
              <p className="text-sm text-muted-foreground font-light">
                integrated environment
              </p>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
