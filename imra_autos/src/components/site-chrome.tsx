import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/review", label: "Reviews" },
  { to: "/about", label: "About" },
  { to: "/booking", label: "Booking" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ink text-lime font-display text-xl transition-transform group-hover:-rotate-6">
            IA
          </span>
          <span className="font-display text-xl tracking-wide">Imran's Autos</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-lime rounded-full" />
                )}
              </Link>
            );
          })}
          <Link
            to="/booking"
            className="ml-3 inline-flex items-center rounded-full bg-ink px-5 py-2 text-sm font-semibold text-lime transition-transform hover:scale-105"
          >
            Book a ride
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden grid h-10 w-10 place-items-center rounded-lg border border-border bg-card"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background fade-up">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {links.map((l) => {
              const active = pathname === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`rounded-lg px-3 py-3 text-base font-medium ${
                    active ? "bg-ink text-lime" : "text-foreground hover:bg-muted"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-lime text-ink font-display text-xl">IA</span>
              <span className="font-display text-2xl">Imran's Autos</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-cream/70">
              Bangladesh's home for adventure ATVs and everyday electric scooters. Ride tested, family run.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-lime">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm text-cream/80">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-lime transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-lime">Visit us</h4>
            <address className="mt-4 not-italic text-sm text-cream/80 space-y-2">
              <div>Dhaka Showroom</div>
              <div>Sat – Thu · 10am – 8pm</div>
              <div>hello@imranautos.com</div>
            </address>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/60 sm:flex-row">
          <div>© {new Date().getFullYear()} Imran's Autos. All rights reserved.</div>
          <div>Built with care in Dhaka.</div>
        </div>
      </div>
    </footer>
  );
}
