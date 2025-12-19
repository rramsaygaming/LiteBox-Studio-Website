import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PublicLayout } from "@/components/layout/public-layout";
import type { CaseStudy } from "@shared/schema";

type Category = "all" | "broadcast" | "content" | "culinary";

const categories: { value: Category; label: string }[] = [
  { value: "all", label: "All" },
  { value: "broadcast", label: "Broadcast" },
  { value: "content", label: "Content" },
  { value: "culinary", label: "Culinary" },
];

export default function Work() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const { data: caseStudies = [] } = useQuery<CaseStudy[]>({
    queryKey: ["/api/public/case-studies"],
  });

  const filteredStudies =
    activeCategory === "all"
      ? caseStudies
      : caseStudies.filter((study) => study.category === activeCategory);

  return (
    <PublicLayout>
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl font-light tracking-wide" data-testid="text-page-heading">
              Work
            </h1>
            <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-2xl">
              Selected projects.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-8 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-6 text-sm">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setActiveCategory(category.value)}
                className={`font-light transition-opacity ${
                  activeCategory === category.value
                    ? "opacity-100"
                    : "opacity-40 hover:opacity-70"
                }`}
                data-testid={`button-filter-${category.value}`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {filteredStudies.map((study) => (
              <div
                key={study.id}
                className="space-y-4"
                data-testid={`card-case-study-${study.id}`}
              >
                <div className="aspect-[4/3] bg-muted/20 rounded-sm" />
                <div className="space-y-2">
                  <h3 className="text-lg font-light">{study.title}</h3>
                  <p className="text-sm text-muted-foreground font-light">
                    {study.client}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredStudies.length === 0 && (
            <p className="text-center text-muted-foreground font-light py-12">
              No projects to show.
            </p>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
