import { Link } from "wouter";

export function Footer() {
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
            <Link href="/space">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-light">
                The Space
              </span>
            </Link>
            <Link href="/what-we-do">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-light">
                What We Do
              </span>
            </Link>
            <Link href="/work">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-light">
                Work
              </span>
            </Link>
            <Link href="/visit">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-light">
                Visit
              </span>
            </Link>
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
