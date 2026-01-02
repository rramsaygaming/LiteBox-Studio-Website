import { useQuery } from "@tanstack/react-query";
import { TemplateRenderer } from "@/components/template-renderer";
import { PublicLayout } from "@/components/layout/public-layout";
import { Skeleton } from "@/components/ui/skeleton";
import type { Page } from "@shared/schema";

interface CMSPageProps {
  slug: string;
}

export default function CMSPage({ slug }: CMSPageProps) {
  const { data: page, isLoading, error } = useQuery<Page>({
    queryKey: ["/api/public/pages", slug],
  });

  if (isLoading) {
    return (
      <PublicLayout>
        <div className="pt-32 pb-20 px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-6">
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-4/5" />
          </div>
        </div>
      </PublicLayout>
    );
  }

  if (error || !page) {
    return (
      <PublicLayout>
        <div className="pt-32 pb-20 px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-3xl font-light">Page Not Found</h1>
            <p className="text-muted-foreground">
              The page you're looking for doesn't exist or has been moved.
            </p>
          </div>
        </div>
      </PublicLayout>
    );
  }

  return <TemplateRenderer page={page} />;
}
