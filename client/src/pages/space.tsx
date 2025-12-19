import { PublicLayout } from "@/components/layout/public-layout";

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
              Two distinct environments. Designed with intention. Built for
              production.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-24 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="aspect-[16/9] bg-muted/20 rounded-sm mb-6" />
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-light mb-4">Studio A</h2>
                <p className="text-muted-foreground font-light leading-relaxed">
                  A design-forward production environment. Controlled lighting.
                  Flexible configurations. Everything you need for efficient
                  content capture.
                </p>
              </div>

              <div className="aspect-[4/3] bg-muted/20 rounded-sm" />

              <ul className="space-y-3 text-sm text-muted-foreground font-light">
                <li>Multi-camera production</li>
                <li>Professional lighting systems</li>
                <li>Broadcast-quality audio</li>
                <li>Green room and hospitality</li>
                <li>Post-production support</li>
              </ul>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-light mb-4">Studio B</h2>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Kitchen and bar integrated with production capability.
                  Designed for culinary content, tastings, and hospitality
                  activations.
                </p>
              </div>

              <div className="aspect-[4/3] bg-muted/20 rounded-sm" />

              <ul className="space-y-3 text-sm text-muted-foreground font-light">
                <li>Commercial-grade kitchen</li>
                <li>Designed bar setup</li>
                <li>Production integration</li>
                <li>Chef collaborations</li>
                <li>Tasting experiences</li>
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
