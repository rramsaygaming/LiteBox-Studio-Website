import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Page } from "@shared/schema";

interface NavigationData {
  header: Page[];
  footer: Page[];
}

export function Footer() {
  const { data: navData } = useQuery<NavigationData>({
    queryKey: ["/api/public/navigation"],
  });
  
  const footerLinks = navData?.footer?.map(page => ({
    name: page.title,
    href: page.slug === "home" ? "/" : `/${page.slug}`,
  })) || [];

  return (
    <footer className="py-16 px-6 lg:px-8 border-t border-border/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-4">
            <Link href="/">
              <span className="text-lg font-light tracking-wide cursor-pointer">
                The LiteBox
              </span>
            </Link>
            <p className="text-sm text-muted-foreground font-light max-w-xs">
              A place to produce, host, and broadcast.
            </p>
          </div>

          <div className="flex flex-wrap gap-12 text-sm">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-light">
                  {link.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground font-light">
          <p>Hartford, Connecticut</p>
          <p>&copy; {new Date().getFullYear()} The LiteBox</p>
        </div>
      </div>
    </footer>
  );
}
