import { Link } from "wouter";
import { PublicLayout } from "@/components/layout/public-layout";

export default function Home() {
  return (
    <PublicLayout>
      <section className="relative min-h-screen flex items-center justify-center bg-[#0a0a0a]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 50%)`
        }} />

        <div className="relative z-10 text-center px-6 max-w-3xl animate-fade-in">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-white/90 tracking-wide leading-relaxed"
            data-testid="text-hero-heading"
          >
            A place to produce, host, and broadcast.
          </h1>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-fade-in-delay">
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/20 to-white/40" />
        </div>
      </section>

      <section className="py-32 px-6 lg:px-8 bg-background">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <p className="text-xl sm:text-2xl font-light text-muted-foreground leading-relaxed">
              Two distinct studios. Designed with intention.
            </p>
            <p className="text-lg font-light text-muted-foreground/70 leading-relaxed max-w-2xl">
              Corporate broadcast. Brand content. Culinary activations.
              Everything integrated. Nothing complicated.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div className="space-y-6">
            <div className="aspect-[4/3] bg-muted/30 rounded-sm" />
            <div className="space-y-3">
              <h3 className="text-lg font-light">Studio A</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                Brand content and production days. Designed for interviews,
                campaigns, and executive video.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="aspect-[4/3] bg-muted/30 rounded-sm" />
            <div className="space-y-3">
              <h3 className="text-lg font-light">Studio B</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                Kitchen and bar integrated into production. For culinary
                content and hospitality activations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <p className="text-lg font-light text-muted-foreground">
            Hartford, Connecticut
          </p>
          <Link href="/visit">
            <span
              className="inline-block text-sm font-light tracking-wide border-b border-foreground/30 pb-1 cursor-pointer hover:border-foreground transition-colors"
              data-testid="link-visit-space"
            >
              Visit the space
            </span>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
