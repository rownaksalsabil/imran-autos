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

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const s = useSettings();
  const big = size === "lg";
  return (
    <Link to="/" className="group flex items-center gap-3">
      {s.logo_url ? (
        <img src={s.logo_url} alt={s.business_name} className={`${big ? "h-16" : "h-11"} w-auto max-w-[160px] object-contain`} />
      ) : (
        <>
          <img
            src="/logo-mark.png"
            alt=""
            className={`${big ? "h-14" : "h-9"} w-auto transition-transform duration-500 group-hover:-translate-x-0.5 group-hover:-rotate-3`}
          />
          <span className="flex flex-col leading-none">
            <span className={`font-display ${big ? "text-4xl" : "text-2xl"} tracking-[0.08em] text-gold`}>
              {s.business_name.toUpperCase()}
            </span>
            <span className={`${big ? "text-[11px]" : "text-[8px]"} mt-0.5 font-semibold tracking-[0.42em] text-lime/80`}>
              ATV QUAD BIKE BD
            </span>
          </span>
        </>
      )}
    </Link>
  );
}

function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex rounded-full border border-lime/30 p-0.5 text-xs font-semibold">
      {(["en", "bn"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          className={`rounded-full px-2.5 py-1 transition-colors ${lang === l ? "bg-lime text-ink" : "text-muted-foreground"}`}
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
      className="flex items-center gap-1.5 rounded-full border border-lime/30 px-3 py-2 text-sm font-medium text-lime hover:bg-lime/10"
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
        <div className="bg-gold px-4 py-2 text-center text-sm font-semibold text-ink">{announcement}</div>
      )}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled || open ? "border-b border-lime/15 bg-background/80 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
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
                  isActive(l.to) ? "text-lime" : "text-muted-foreground hover:text-foreground"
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
              className="hidden items-center gap-1.5 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ink sm:flex"
            >
              <Phone className="h-4 w-4" /> {s.phone}
            </a>
            <AccountLink />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-full border border-lime/30 text-lime xl:hidden"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-lime/15 bg-background/95 px-4 pb-6 backdrop-blur-xl xl:hidden">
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
            <a href={telLink(s.phone)} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-lime py-3 font-semibold text-ink">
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
  const { t, pick, lang } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-lime/15 bg-ink">
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* big call-to-action */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-lime/15 py-16 md:flex-row md:items-end">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-lime">
              {lang === "bn" ? "চলুন রাইড শুরু করি" : "Ready to ride?"}
            </div>
            <a href={telLink(s.phone)} className="mt-3 block font-display text-5xl tracking-wide text-gold transition-opacity hover:opacity-80 sm:text-7xl">
              {s.phone}
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            {s.whatsapp && (
              <a href={whatsappLink(s.whatsapp)} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-105">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            )}
            <Link to="/contact" className="rounded-full border border-lime/50 px-6 py-3.5 text-sm font-semibold text-lime hover:bg-lime/10">
              {t("contact")}
            </Link>
          </div>
        </div>

        <div className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo size="lg" />
            <p className="mt-5 max-w-sm text-sm text-muted-foreground">{pick(s, "tagline")}</p>
            <SocialLinks s={s} className="mt-6" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-lime">{t("visitUs")}</div>
            <a href={s.map_link} target="_blank" rel="noreferrer" className="mt-4 flex gap-2 text-sm text-cream/80 hover:text-lime">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" /> {pick(s, "address")}
            </a>
            <a href={telLink(s.phone)} className="mt-3 flex gap-2 text-sm text-cream/80 hover:text-lime">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-lime" /> {s.phone}
            </a>
            {s.email && (
              <a href={`mailto:${s.email}`} className="mt-3 block text-sm text-cream/80 hover:text-lime">
                {s.email}
              </a>
            )}
            {pick(s, "hours") && <p className="mt-3 whitespace-pre-line text-sm text-muted-foreground">{pick(s, "hours")}</p>}
          </div>
          <div className="grid grid-cols-2 content-start gap-x-4 gap-y-2 text-sm">
            {[...links, { to: "/reviews", key: "reviews" as StringKey }].map((l) => (
              <Link key={l.to} to={l.to} className="text-cream/70 transition-colors hover:text-lime">
                {t(l.key)}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="relative border-t border-lime/10 py-6 text-center text-xs text-muted-foreground">
        © {year} {s.business_name} · {s.owner_name}
      </div>
    </footer>
  );
}
