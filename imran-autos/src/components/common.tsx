import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, SVGProps, TextareaHTMLAttributes } from "react";
import { useAuth } from "@/lib/auth";
import { formatPrice } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { isConfigured } from "@/lib/supabase";
import type { Product, ProductStatus, Settings } from "@/lib/types";

// ------------------------------------------------------------------ brand icons
type IconProps = SVGProps<SVGSVGElement>;
const svg = (path: string) =>
  function Icon(props: IconProps) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
        <path d={path} />
      </svg>
    );
  };
export const FacebookIcon = svg(
  "M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z",
);
export const InstagramIcon = svg(
  "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z",
);
export const TikTokIcon = svg(
  "M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 5 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6z",
);
export const YouTubeIcon = svg(
  "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z",
);
export const WhatsAppIcon = svg(
  "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.6 2.1 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.6.4.1.1.1.7-.2 1.4z",
);
export const MessengerIcon = svg(
  "M12 2C6.4 2 2 6.1 2 11.6c0 2.9 1.2 5.4 3.1 7.1v3.3l3-1.7c.9.3 1.9.4 2.9.4 5.6 0 10-4.1 10-9.6S17.6 2 12 2zm1 12.9-2.5-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7-5.5 5.8z",
);

export function SocialLinks({ s, className = "" }: { s: Settings; className?: string }) {
  const items = [
    { href: s.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: s.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: s.tiktok, label: "TikTok", Icon: TikTokIcon },
    { href: s.youtube, label: "YouTube", Icon: YouTubeIcon },
  ].filter((i) => i.href);
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
          className="grid h-10 w-10 place-items-center rounded-full border border-lime/30 text-lime transition-all hover:-translate-y-0.5 hover:bg-lime hover:text-ink"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}

// ------------------------------------------------------------------ products
const STATUS_STYLE: Record<ProductStatus, string> = {
  in_stock: "bg-emerald-400 text-ink",
  new_arrival: "bg-lime text-ink",
  coming_soon: "border border-lime/60 bg-ink/80 text-lime backdrop-blur",
  out_of_stock: "bg-muted text-muted-foreground",
};

export function StatusBadge({ status, className = "" }: { status: ProductStatus; className?: string }) {
  const { t } = useLang();
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${STATUS_STYLE[status]} ${className}`}
    >
      {t(status)}
    </span>
  );
}

export function Price({ p, className = "" }: { p: Pick<Product, "price" | "price_note">; className?: string }) {
  const { t } = useLang();
  const price = formatPrice(p.price);
  return (
    <span className={className}>
      {p.price_note && price ? <span className="mr-1 text-xs font-sans font-medium text-muted-foreground">{p.price_note}</span> : null}
      {price ?? t("callForPrice")}
    </span>
  );
}

export function ProductImage({ p, className = "" }: { p: Product; className?: string }) {
  if (p.images[0]) {
    return <img src={p.images[0]} alt={p.name_en} loading="lazy" className={`h-full w-full object-cover ${className}`} />;
  }
  // no photo yet: the gold logo emblem on black
  return (
    <span className="flex flex-col items-center gap-3 opacity-60">
      <img src="/logo-mark.png" alt="" className="w-28" />
      <span className="font-display text-xl uppercase tracking-widest text-lime/70">{p.category}</span>
    </span>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const { pick, t } = useLang();
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:border-lime/40 hover:shadow-[0_30px_60px_-30px_oklch(0.8_0.115_82/0.45)]">
      <Link
        to="/products/$id"
        params={{ id: p.id }}
        className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_center,oklch(0.22_0.02_80),oklch(0.13_0.004_80))]"
      >
        <StatusBadge status={p.status} className="absolute left-4 top-4 z-10" />
        <ProductImage p={p} className="transition-transform duration-700 group-hover:scale-110" />
        <span className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-card to-transparent" />
      </Link>
      <div className="flex flex-1 flex-col p-5 pt-3">
        <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-lime/80">{p.category}</div>
        <h3 className="mt-1 font-display text-3xl tracking-wide">
          <Link to="/products/$id" params={{ id: p.id }} className="transition-colors group-hover:text-lime">
            {pick(p, "name")}
          </Link>
        </h3>
        {pick(p, "short") && <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{pick(p, "short")}</p>}
        <div className="mt-auto flex items-center justify-between gap-2 pt-5">
          <Price p={p} className="font-display text-2xl text-gold" />
          <Link
            to="/products/$id"
            params={{ id: p.id }}
            className="rounded-full border border-lime/50 px-4 py-2 text-xs font-semibold text-lime transition-colors hover:bg-lime hover:text-ink"
          >
            {t("details")} →
          </Link>
        </div>
      </div>
    </article>
  );
}

// ------------------------------------------------------------------ embeds
export function videoEmbed(url: string): { src: string; vertical: boolean } | null {
  const u = url.trim();
  let m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/);
  if (m) return { src: `https://www.youtube.com/embed/${m[1]}`, vertical: /shorts\//.test(u) };
  m = u.match(/tiktok\.com\/@[^/]+\/video\/(\d+)/);
  if (m) return { src: `https://www.tiktok.com/embed/v2/${m[1]}`, vertical: true };
  m = u.match(/instagram\.com\/(?:p|reel|reels|tv)\/([\w-]+)/);
  if (m) return { src: `https://www.instagram.com/p/${m[1]}/embed`, vertical: true };
  if (/facebook\.com|fb\.watch/.test(u)) {
    return {
      src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(u)}&show_text=false`,
      vertical: /\/reel\//.test(u),
    };
  }
  return null;
}

export function VideoEmbed({ url, title }: { url: string; title?: string }) {
  const e = videoEmbed(url);
  if (!e) {
    return (
      <a href={url} target="_blank" rel="noreferrer" className="block rounded-2xl bg-lime p-6 text-ink underline">
        {title || url}
      </a>
    );
  }
  return (
    <div className={`overflow-hidden rounded-2xl bg-ink ${e.vertical ? "mx-auto aspect-[9/16] max-w-[340px]" : "aspect-video"}`}>
      <iframe
        src={e.src}
        title={title || "Video"}
        className="h-full w-full"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}

export function MapEmbed({ query, className = "" }: { query: string; className?: string }) {
  if (!query) return null;
  return (
    <iframe
      title="Map"
      src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`}
      className={`h-full min-h-[280px] w-full rounded-3xl border border-border ${className}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}

export function FacebookFeed({ pageUrl, height = 560 }: { pageUrl: string; height?: number }) {
  if (!pageUrl) return null;
  const src = `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(pageUrl)}&tabs=timeline&width=500&height=${height}&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`;
  return (
    <div className="mx-auto w-full max-w-[500px] overflow-hidden rounded-3xl border border-border bg-card">
      <iframe title="Facebook" src={src} width="500" height={height} className="w-full" style={{ border: "none" }} loading="lazy" allow="encrypted-media" />
    </div>
  );
}

// ------------------------------------------------------------------ page bits
export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="fade-up max-w-3xl">
      {eyebrow && (
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-lime">
          <span className="h-px w-10 bg-lime" /> {eyebrow}
        </div>
      )}
      <h1 className="mt-3 font-display text-6xl leading-none tracking-wide sm:text-8xl">{title}</h1>
      {children && <div className="mt-4 text-muted-foreground">{children}</div>}
    </header>
  );
}

/** Section heading in the portfolio style: big outlined number + gold label. */
export function SectionTitle({ n, label, title, action }: { n: string; label: string; title: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div className="relative">
        <span aria-hidden className="outline-text pointer-events-none absolute -left-1 -top-10 font-display text-[7rem] leading-none sm:-top-14 sm:text-[9rem]">
          {n}
        </span>
        <div className="relative flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-lime">
          <span className="h-px w-10 bg-lime" /> {label}
        </div>
        <h2 className="relative mt-3 font-display text-5xl tracking-wide sm:text-6xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function SetupNotice() {
  const { t } = useLang();
  if (isConfigured) return null;
  return (
    <div className="mb-6 rounded-2xl border border-amber-400/60 bg-amber-400/10 p-4 text-sm text-amber-200">{t("setupNeeded")}</div>
  );
}

export function Stars({ n }: { n: number }) {
  return (
    <div className="flex text-amber-400" aria-label={`${n} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < n ? "fill-current" : "opacity-30"}`} />
      ))}
    </div>
  );
}

export function Loading() {
  return (
    <div className="grid place-items-center py-16">
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-lime/20 border-t-lime" />
    </div>
  );
}

/** Shows children only to logged-in users; others get a login button. */
export function RequireLogin({ children }: { children: ReactNode }) {
  const { loading, user } = useAuth();
  const { t } = useLang();
  if (loading) return <Loading />;
  if (!user) {
    return (
      <div className="rounded-3xl border border-border bg-card p-10 text-center">
        <p className="text-muted-foreground">{t("loginToContinue")}</p>
        <Link
          to="/login"
          search={{ next: typeof window !== "undefined" ? window.location.pathname + window.location.search : "/" }}
          className="mt-5 inline-flex rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink"
        >
          {t("login")} / {t("signup")}
        </Link>
      </div>
    );
  }
  return <>{children}</>;
}

// ------------------------------------------------------------------ form fields
const inputCls =
  "mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition-all focus:border-lime focus:ring-2 focus:ring-lime/20";

export function Field({ label, children, full }: { label: string; children: ReactNode; full?: boolean }) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${inputCls} ${props.className ?? ""}`} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={4} {...props} className={`${inputCls} ${props.className ?? ""}`} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${inputCls} ${props.className ?? ""}`} />;
}

export function SubmitButton({ busy, children }: { busy?: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-lime px-8 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-105 disabled:opacity-60 disabled:hover:scale-100"
    >
      {busy && <span className="h-3 w-3 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />}
      {children}
    </button>
  );
}
