import { Link } from "wouter";
import { PublicLayout } from "@/components/layout/public-layout";
import { Button } from "@/components/ui/button";
import culinaryImage from "@assets/generated_images/culinary_activation_showcase.png";
import studioBImage from "@assets/generated_images/studio_b_kitchen_bar_studio.png";

export default function Culinary() {
  return (
    <PublicLayout>
      <section className="relative min-h-[70vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${studioBImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

        <div className="relative z-10 text-center px-6 max-w-3xl animate-fade-in">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-white/90 tracking-wide leading-relaxed"
            data-testid="text-culinary-heading"
          >
            Culinary Activations
          </h1>
          <p className="mt-6 text-lg text-white/70 font-light max-w-xl mx-auto">
            Kitchen and bar integrated with full production capability.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <p className="text-xl font-light text-muted-foreground leading-relaxed">
              Studio B combines a commercial-grade kitchen and designed bar with 
              production infrastructure. Built for culinary content, chef collaborations, 
              and hospitality brand experiences.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="aspect-[4/3] rounded-sm overflow-hidden">
              <img
                src={culinaryImage}
                alt="Culinary activation at The LiteBox"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-2xl font-light">Activation Types</h2>
              <ul className="space-y-4 text-muted-foreground font-light">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Recipe and cooking content</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Cocktail and spirits programming</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Chef collaborations and demonstrations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Private tasting experiences</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Food and beverage brand launches</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-2 flex-shrink-0" />
                  <span>Hospitality training and development</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-light mb-12">Kitchen & Bar Features</h2>
          <div className="grid sm:grid-cols-2 gap-x-16 gap-y-6 text-muted-foreground font-light">
            <div className="space-y-4">
              <p>Commercial-grade appliances</p>
              <p>Prep stations and storage</p>
              <p>Designed bar with backbar display</p>
              <p>Premium glassware and equipment</p>
            </div>
            <div className="space-y-4">
              <p>Integrated camera positions</p>
              <p>Overhead and detail lighting</p>
              <p>Production crew support</p>
              <p>Full post-production available</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h2 className="text-2xl font-light">Plan your activation</h2>
          <p className="text-muted-foreground font-light">
            Tour the kitchen and bar studio and discuss your concept.
          </p>
          <Link href="/visit">
            <Button variant="outline" size="lg" data-testid="button-cta-culinary">
              Schedule a walkthrough
            </Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
