import { Link } from "wouter";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import type { Page, PageContent } from "@shared/schema";
import { PublicLayout } from "@/components/layout/public-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface TemplateRendererProps {
  page: Page;
}

export function TemplateRenderer({ page }: TemplateRendererProps) {
  const content = page.content as PageContent | null;
  const blocks = content?.blocks || {};

  return (
    <PublicLayout>
      {renderBlocks(page.templateKey || "home", blocks)}
    </PublicLayout>
  );
}

function renderBlocks(templateKey: string, blocks: Record<string, any>) {
  switch (templateKey) {
    case "home":
      return <HomeTemplate blocks={blocks} />;
    case "space":
      return <SpaceTemplate blocks={blocks} />;
    case "whatwedo":
      return <WhatWeDoTemplate blocks={blocks} />;
    case "service":
      return <ServiceTemplate blocks={blocks} />;
    case "contact":
      return <ContactTemplate blocks={blocks} />;
    case "work":
      return <WorkTemplate blocks={blocks} />;
    default:
      return <GenericTemplate blocks={blocks} />;
  }
}

function HomeTemplate({ blocks }: { blocks: Record<string, any> }) {
  const hero = blocks.hero || {};
  const intro = blocks.intro || {};
  const studios = blocks.studios || {};
  const cta = blocks.cta || {};

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center">
        {hero.image && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${hero.image})` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

        <div className="relative z-10 text-center px-6 max-w-3xl animate-fade-in">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-white/90 tracking-wide leading-relaxed"
            data-testid="text-hero-heading"
          >
            {hero.headline || "Welcome"}
          </h1>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-fade-in-delay">
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/20 to-white/40" />
        </div>
      </section>

      {intro.paragraphs?.length > 0 && (
        <section className="py-32 px-6 lg:px-8 bg-background">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {intro.paragraphs.map((p: string, i: number) => (
                <p
                  key={i}
                  className={i === 0
                    ? "text-xl sm:text-2xl font-light text-muted-foreground leading-relaxed"
                    : "text-lg font-light text-muted-foreground/70 leading-relaxed max-w-2xl"
                  }
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {studios.items?.length > 0 && (
        <section className="py-24 px-6 lg:px-8">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
            {studios.items.map((studio: any, i: number) => (
              <div key={i} className="space-y-6">
                {studio.image && (
                  <div className="aspect-[4/3] rounded-sm overflow-hidden">
                    <img
                      src={studio.image}
                      alt={studio.title || `Studio ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="space-y-3">
                  <h3 className="text-lg font-light">{studio.title}</h3>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">
                    {studio.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {(cta.headline || cta.buttonText) && (
        <section className="py-32 px-6 lg:px-8 border-t border-border/20">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            {cta.headline && (
              <p className="text-lg font-light text-muted-foreground">
                {cta.headline}
              </p>
            )}
            {cta.buttonText && cta.buttonLink && (
              <Link href={cta.buttonLink}>
                <span
                  className="inline-block text-sm font-light tracking-wide border-b border-foreground/30 pb-1 cursor-pointer hover:border-foreground transition-colors"
                  data-testid="link-cta-button"
                >
                  {cta.buttonText}
                </span>
              </Link>
            )}
          </div>
        </section>
      )}
    </>
  );
}

function SpaceTemplate({ blocks }: { blocks: Record<string, any> }) {
  const header = blocks.header || {};
  const heroImage = blocks.heroImage || {};
  const studios = blocks.studios || {};
  const stats = blocks.stats || {};

  return (
    <>
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl font-light tracking-wide" data-testid="text-page-heading">
              {header.headline || "The Space"}
            </h1>
            {header.subheadline && (
              <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-2xl">
                {header.subheadline}
              </p>
            )}
          </div>
        </div>
      </section>

      {heroImage.image && (
        <section className="pb-24 px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="aspect-[16/9] rounded-sm overflow-hidden mb-6">
              <img
                src={heroImage.image}
                alt={heroImage.alt || ""}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {studios.items?.length > 0 && (
        <section className="py-24 px-6 lg:px-8 border-t border-border/20">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-20">
              {studios.items.map((studio: any, i: number) => (
                <div key={i} className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-light mb-4">{studio.title}</h2>
                    <p className="text-muted-foreground font-light leading-relaxed">
                      {studio.description}
                    </p>
                  </div>

                  {studio.image && (
                    <div className="aspect-[4/3] rounded-sm overflow-hidden">
                      <img
                        src={studio.image}
                        alt={studio.title || ""}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {studio.features?.length > 0 && (
                    <ul className="space-y-3 text-sm text-muted-foreground font-light">
                      {studio.features.map((feature: string, j: number) => (
                        <li key={j}>{feature}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {stats.stats?.length > 0 && (
        <section className="py-24 px-6 lg:px-8 border-t border-border/20">
          <div className="max-w-4xl mx-auto">
            <div className="grid sm:grid-cols-3 gap-12 text-center">
              {stats.stats.map((stat: any, i: number) => (
                <div key={i} className="space-y-2">
                  <p className="text-3xl font-light">{stat.value}</p>
                  <p className="text-sm text-muted-foreground font-light">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function WhatWeDoTemplate({ blocks }: { blocks: Record<string, any> }) {
  const header = blocks.header || {};
  const services = blocks.services || {};
  const capabilities = blocks.capabilities || {};
  const cta = blocks.cta || {};

  return (
    <>
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl font-light tracking-wide" data-testid="text-page-heading">
              {header.headline || "What We Do"}
            </h1>
            {header.subheadline && (
              <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-2xl">
                {header.subheadline}
              </p>
            )}
          </div>
        </div>
      </section>

      {services.items?.length > 0 && (
        <section className="py-24 px-6 lg:px-8">
          <div className="max-w-6xl mx-auto space-y-24">
            {services.items.map((service: any, i: number) => (
              <div key={i} className={`grid lg:grid-cols-2 gap-16 ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                {service.image && (
                  <div className={`aspect-[4/3] rounded-sm overflow-hidden ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <img
                      src={service.image}
                      alt={service.title || ""}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className={`space-y-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h2 className="text-2xl font-light">{service.title}</h2>
                  <p className="text-muted-foreground font-light leading-relaxed">
                    {service.description}
                  </p>
                  {service.features?.length > 0 && (
                    <ul className="space-y-2 text-sm text-muted-foreground font-light">
                      {service.features.map((feature: string, j: number) => (
                        <li key={j}>{feature}</li>
                      ))}
                    </ul>
                  )}
                  {service.linkUrl && service.linkText && (
                    <Link href={service.linkUrl}>
                      <span className="inline-block text-sm font-light tracking-wide border-b border-foreground/30 pb-1 cursor-pointer hover:border-foreground transition-colors">
                        {service.linkText}
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {capabilities.features?.length > 0 && (
        <section className="py-24 px-6 lg:px-8 border-t border-border/20">
          <div className="max-w-6xl mx-auto">
            {capabilities.title && (
              <h2 className="text-2xl font-light mb-12">{capabilities.title}</h2>
            )}
            <div className={`grid gap-6 ${capabilities.columns === 2 ? "md:grid-cols-2" : capabilities.columns === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
              {capabilities.features.map((feature: string, i: number) => (
                <p key={i} className="text-sm text-muted-foreground font-light">{feature}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection cta={cta} />
    </>
  );
}

function ServiceTemplate({ blocks }: { blocks: Record<string, any> }) {
  const hero = blocks.hero || {};
  const intro = blocks.intro || {};
  const details = blocks.details || {};
  const features = blocks.features || {};
  const cta = blocks.cta || {};

  return (
    <>
      <section className="relative min-h-[60vh] flex items-center justify-center">
        {hero.image && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${hero.image})` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

        <div className="relative z-10 text-center px-6 max-w-3xl animate-fade-in">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-white/90 tracking-wide leading-relaxed mb-4"
            data-testid="text-hero-heading"
          >
            {hero.headline || "Service"}
          </h1>
          {hero.subheadline && (
            <p className="text-lg text-white/70 font-light">{hero.subheadline}</p>
          )}
        </div>
      </section>

      {intro.paragraphs?.length > 0 && (
        <section className="py-24 px-6 lg:px-8 bg-background">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {intro.paragraphs.map((p: string, i: number) => (
                <p key={i} className="text-lg text-muted-foreground font-light leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {(details.image || details.items?.length > 0) && (
        <section className="py-24 px-6 lg:px-8">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">
            {details.image && (
              <div className="aspect-[4/3] rounded-sm overflow-hidden">
                <img
                  src={details.image}
                  alt={details.imageAlt || ""}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="space-y-6">
              {details.title && (
                <h2 className="text-2xl font-light">{details.title}</h2>
              )}
              {details.items?.length > 0 && (
                <ul className="space-y-3 text-muted-foreground font-light">
                  {details.items.map((item: string, i: number) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {features.features?.length > 0 && (
        <section className="py-24 px-6 lg:px-8 border-t border-border/20">
          <div className="max-w-6xl mx-auto">
            {features.title && (
              <h2 className="text-2xl font-light mb-12">{features.title}</h2>
            )}
            <div className={`grid gap-6 ${features.columns === 2 ? "md:grid-cols-2" : features.columns === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
              {features.features.map((feature: string, i: number) => (
                <p key={i} className="text-sm text-muted-foreground font-light">{feature}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection cta={cta} />
    </>
  );
}

function LeadCaptureForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    inquiryType: "not_sure" as const
  });

  const mutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return apiRequest("POST", "/api/leads", {
        name: data.name,
        email: data.email,
        company: data.company || undefined,
        message: data.message || undefined,
        inquiryType: data.inquiryType,
        source: "website"
      });
    },
    onSuccess: () => {
      toast({
        title: "Message sent",
        description: "Thank you for your interest. We'll be in touch soon.",
      });
      setFormData({
        name: "",
        email: "",
        company: "",
        message: "",
        inquiryType: "not_sure"
      });
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast({
        title: "Required fields missing",
        description: "Please provide your name and email.",
        variant: "destructive",
      });
      return;
    }
    mutation.mutate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-sm font-light">Name *</Label>
        <Input
          id="name"
          data-testid="input-name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Your name"
          className="font-light"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-light">Email *</Label>
        <Input
          id="email"
          type="email"
          data-testid="input-email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="you@company.com"
          className="font-light"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="company" className="text-sm font-light">Company</Label>
        <Input
          id="company"
          data-testid="input-company"
          value={formData.company}
          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          placeholder="Your company"
          className="font-light"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="text-sm font-light">Message</Label>
        <Textarea
          id="message"
          data-testid="input-message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell us about your project or event..."
          rows={5}
          className="font-light resize-none"
        />
      </div>

      <Button
        type="submit"
        data-testid="button-submit-lead"
        disabled={mutation.isPending}
        className="w-full"
      >
        {mutation.isPending ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}

function ContactTemplate({ blocks }: { blocks: Record<string, any> }) {
  const header = blocks.header || {};
  const intro = blocks.intro || {};

  return (
    <>
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl font-light tracking-wide" data-testid="text-page-heading">
              {header.headline || "Contact Us"}
            </h1>
            {header.subheadline && (
              <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-2xl">
                {header.subheadline}
              </p>
            )}
          </div>
        </div>
      </section>

      {intro.paragraphs?.length > 0 && (
        <section className="pb-12 px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {intro.paragraphs.map((p: string, i: number) => (
                <p key={i} className="text-lg text-muted-foreground font-light leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="pb-24 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <LeadCaptureForm />
        </div>
      </section>
    </>
  );
}

function WorkTemplate({ blocks }: { blocks: Record<string, any> }) {
  const header = blocks.header || {};

  return (
    <>
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl font-light tracking-wide" data-testid="text-page-heading">
              {header.headline || "Our Work"}
            </h1>
            {header.subheadline && (
              <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-2xl">
                {header.subheadline}
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function GenericTemplate({ blocks }: { blocks: Record<string, any> }) {
  const header = blocks.header || {};
  const hero = blocks.hero || {};
  const intro = blocks.intro || {};

  const headline = header.headline || hero.headline;
  const subheadline = header.subheadline || hero.subheadline;

  return (
    <>
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl font-light tracking-wide" data-testid="text-page-heading">
              {headline || "Page"}
            </h1>
            {subheadline && (
              <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-2xl">
                {subheadline}
              </p>
            )}
          </div>
        </div>
      </section>

      {intro.paragraphs?.length > 0 && (
        <section className="pb-24 px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {intro.paragraphs.map((p: string, i: number) => (
                <p key={i} className="text-lg text-muted-foreground font-light leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function CTASection({ cta }: { cta: any }) {
  if (!cta.headline && !cta.buttonText) return null;

  return (
    <section className="py-32 px-6 lg:px-8 border-t border-border/20">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        {cta.headline && (
          <h3 className="text-2xl font-light">{cta.headline}</h3>
        )}
        {cta.subheadline && (
          <p className="text-muted-foreground font-light">{cta.subheadline}</p>
        )}
        {cta.buttonText && cta.buttonLink && (
          <Link href={cta.buttonLink}>
            <span
              className="inline-block text-sm font-light tracking-wide border-b border-foreground/30 pb-1 cursor-pointer hover:border-foreground transition-colors"
              data-testid="link-cta-button"
            >
              {cta.buttonText}
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
