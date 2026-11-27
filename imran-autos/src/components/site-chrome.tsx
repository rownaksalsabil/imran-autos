import { Link, useRouterState } from "@tanstack/react-router";
import { MapPin, Menu, Phone, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { telLink, useSettings, whatsappLink } from "@/lib/data";
import { useLang, type StringKey } from "@/lib/i18n";
import { SocialLinks, WhatsAppIcon } from "./common";

const links: { to: string; key: StringKey }[] = [
  { to: "/", key: "home" },
  { to: "/products", key: "products" },
  { to: "/videos", key: "videos" },
  { to: "/blog", key: "news" },
  { to: "/faq", key: "faq" },
  { to: "/about", key: "about" },
  { to: "/contact", key: "contact" },
];

export function Logo() {
  const s = useSettings();
  return (
    <Link to="/" className="group flex items-center gap-2">
      {s.logo_url ? (
        <img src={s.logo_url} alt={s.business_name} className="h-10 w-auto max-w-[140px] object-contain" />
      ) : (
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ink font-display text-xl text-lime transition-transform group-hover:-rotate-6">
          IA
        </span>
      )}
      <span className="font-display text-xl tracking-wide">{s.business_name}</span>
    </Link>
  );
}

function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex rounded-full border border-border p-0.5 text-xs font-semibold">
      {(["en", "bn"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          className={`rounded-full px-2.5 py-1 transition-colors ${lang === l ? "bg-ink text-lime" : "text-muted-foreground"}`}
          aria-pressed={lang === l}
        >
          {l === "en" ? "EN" : "বাং"}
        </button>
      ))}
    </div>
  );
}

function AccountLink() {
  const { user, isAdmin } = useAuth();
  const { t } = useLang();
  if (isAdmin) {
    return (
      <Link to="/admin" className="rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ink">
        {t("admin")}
      </Link>
    );
  }
  return (
    <Link
      to={user ? "/account" : "/login"}
      className="flex items-center gap-1.5 rounded-full border border-border px-3 py-2 text-sm font-medium"
    >
      <User className="h-4 w-4" />
      <span className="hidden lg:inline">{user ? t("myAccount") : t("login")}</span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const s = useSettings();
  const { t, pick } = useLang();
  const announcement = pick(s, "announcement");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <>
      {announcement && (
        <div className="bg-lime px-4 py-2 text-center text-sm font-semibold text-ink">{announcement}</div>
      )}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled || open ? "border-b border-border bg-background/90 backdrop-blur-md" : "bg-background"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-1 xl:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(l.to) ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t(l.key)}
                {isActive(l.to) && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-lime" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LangToggle />
            <a
              href={telLink(s.phone)}
              className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-lime sm:flex"
            >
              <Phone className="h-4 w-4" /> {s.phone}
            </a>
            <AccountLink />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border xl:hidden"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-border bg-background px-4 pb-4 xl:hidden">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`block border-b border-border py-3 text-base font-medium ${isActive(l.to) ? "text-foreground" : "text-muted-foreground"}`}
              >
                {t(l.key)}
              </Link>
            ))}
            <Link to="/reviews" className="block border-b border-border py-3 text-base font-medium text-muted-foreground">
              {t("reviews")}
            </Link>
            <a href={telLink(s.phone)} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-ink py-3 font-semibold text-lime">
              <Phone className="h-4 w-4" /> {t("callNow")}: {s.phone}
            </a>
          </nav>
        )}
      </header>
    </>
  );
}

export function SiteFooter() {
  const s = useSettings();
  const { t, pick } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="font-display text-4xl text-lime">{s.business_name}</div>
          <p className="mt-3 max-w-sm text-sm text-cream/70">{pick(s, "tagline")}</p>
          <SocialLinks s={s} className="mt-6 text-cream" />
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-cream/50">{t("visitUs")}</div>
          <a href={s.map_link} target="_blank" rel="noreferrer" className="mt-3 flex gap-2 text-sm text-cream/80 hover:text-lime">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {pick(s, "address")}
          </a>
          <a href={telLink(s.phone)} className="mt-3 flex gap-2 text-sm text-cream/80 hover:text-lime">
            <Phone className="mt-0.5 h-4 w-4 shrink-0" /> {s.phone}
          </a>
          {s.whatsapp && (
            <a href={whatsappLink(s.whatsapp)} target="_blank" rel="noreferrer" className="mt-3 flex gap-2 text-sm text-cream/80 hover:text-lime">
              <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0" /> WhatsApp
            </a>
          )}
          {s.email && (
            <a href={`mailto:${s.email}`} className="mt-3 block text-sm text-cream/80 hover:text-lime">
              {s.email}
            </a>
          )}
          {pick(s, "hours") && <p className="mt-3 whitespace-pre-line text-sm text-cream/60">{pick(s, "hours")}</p>}
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {[...links, { to: "/reviews", key: "reviews" as StringKey }].map((l) => (
            <Link key={l.to} to={l.to} className="text-cream/70 hover:text-lime">
              {t(l.key)}
            </Link>
          ))}
        </div>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/50">
        © {year} {s.business_name}
      </div>
    </footer>
  );
}
