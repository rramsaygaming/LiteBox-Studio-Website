import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";

const services = [
  { name: "Corporate Broadcast & Events", href: "/corporate-broadcast" },
  { name: "Studio A — Brand Content", href: "/studio-a" },
  { name: "Studio B — Kitchen + Bar", href: "/studio-b" },
];

const navigation = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/">
            <span
              className="text-xl font-semibold tracking-tight cursor-pointer"
              data-testid="link-logo"
            >
              The LiteBox
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <Link href="/">
              <Button
                variant="ghost"
                className={location === "/" ? "bg-accent" : ""}
                data-testid="link-nav-home"
              >
                Home
              </Button>
            </Link>

            {/* Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className={
                    services.some((s) => location === s.href) ? "bg-accent" : ""
                  }
                  data-testid="button-services-dropdown"
                >
                  Services
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-64">
                {services.map((service) => (
                  <DropdownMenuItem key={service.href} asChild>
                    <Link href={service.href}>
                      <span
                        className="w-full cursor-pointer"
                        data-testid={`link-nav-${service.href.slice(1)}`}
                      >
                        {service.name}
                      </span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/work">
              <Button
                variant="ghost"
                className={location === "/work" ? "bg-accent" : ""}
                data-testid="link-nav-work"
              >
                Work
              </Button>
            </Link>

            <Link href="/about">
              <Button
                variant="ghost"
                className={location === "/about" ? "bg-accent" : ""}
                data-testid="link-nav-about"
              >
                About
              </Button>
            </Link>

            <Link href="/contact">
              <Button
                variant="ghost"
                className={location === "/contact" ? "bg-accent" : ""}
                data-testid="link-nav-contact"
              >
                Contact
              </Button>
            </Link>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/contact">
              <Button
                className="hidden md:inline-flex"
                data-testid="button-schedule-walkthrough"
              >
                Schedule a Walkthrough
              </Button>
            </Link>

            {/* Mobile menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  data-testid="button-mobile-menu"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col gap-4 mt-8">
                  <SheetClose asChild>
                    <Link href="/">
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-lg"
                      >
                        Home
                      </Button>
                    </Link>
                  </SheetClose>

                  <div className="space-y-1">
                    <p className="px-4 text-sm font-medium text-muted-foreground">
                      Services
                    </p>
                    {services.map((service) => (
                      <SheetClose key={service.href} asChild>
                        <Link href={service.href}>
                          <Button
                            variant="ghost"
                            className="w-full justify-start pl-8"
                          >
                            {service.name}
                          </Button>
                        </Link>
                      </SheetClose>
                    ))}
                  </div>

                  <SheetClose asChild>
                    <Link href="/work">
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-lg"
                      >
                        Work
                      </Button>
                    </Link>
                  </SheetClose>

                  <SheetClose asChild>
                    <Link href="/about">
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-lg"
                      >
                        About
                      </Button>
                    </Link>
                  </SheetClose>

                  <SheetClose asChild>
                    <Link href="/contact">
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-lg"
                      >
                        Contact
                      </Button>
                    </Link>
                  </SheetClose>

                  <div className="pt-4 border-t">
                    <SheetClose asChild>
                      <Link href="/contact">
                        <Button className="w-full">
                          Schedule a Walkthrough
                        </Button>
                      </Link>
                    </SheetClose>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
}
