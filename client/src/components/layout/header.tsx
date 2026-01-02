import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { useQuery } from "@tanstack/react-query";
import type { Page } from "@shared/schema";

interface NavigationData {
  header: Page[];
  footer: Page[];
}

export function Header() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  
  const { data: navData } = useQuery<NavigationData>({
    queryKey: ["/api/public/navigation"],
  });
  
  const navigation = navData?.header?.map(page => ({
    name: page.title,
    href: page.slug === "home" ? "/" : `/${page.slug}`,
  })) || [];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <nav className="flex items-center justify-between gap-6">
          <Link href="/">
            <span
              className={`text-lg font-light tracking-wide cursor-pointer transition-opacity duration-300 ${
                isHome && !scrolled ? "text-white/90" : ""
              }`}
              data-testid="link-logo"
            >
              The LiteBox
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                <span
                  className={`text-sm font-light tracking-wide cursor-pointer transition-all duration-300 ${
                    location === item.href
                      ? "opacity-100"
                      : "opacity-60 hover:opacity-100"
                  } ${isHome && !scrolled ? "text-white/90" : ""}`}
                  data-testid={`link-nav-${item.href.slice(1)}`}
                >
                  {item.name}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`md:hidden ${isHome && !scrolled ? "text-white/90" : ""}`}
                  data-testid="button-mobile-menu"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 border-l-0">
                <div className="flex flex-col gap-6 mt-12">
                  {navigation.map((item) => (
                    <SheetClose key={item.href} asChild>
                      <Link href={item.href}>
                        <span
                          className={`text-lg font-light tracking-wide cursor-pointer ${
                            location === item.href
                              ? "opacity-100"
                              : "opacity-60"
                          }`}
                        >
                          {item.name}
                        </span>
                      </Link>
                    </SheetClose>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
}
