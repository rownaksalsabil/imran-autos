import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { telLink, useSettings, whatsappLink } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { FacebookIcon, SocialLinks, WhatsAppIcon } from "./common";

function Row({ href, icon, children }: { href?: string; icon: ReactNode; children: ReactNode }) {
  return (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="flex items-start gap-3 text-cream/85 transition-colors hover:text-lime"
    >
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-lime/30 text-lime">{icon}</span>
      <span className="pt-1.5">{children}</span>
    </a>
  );
}

/** The visiting card, as a web card. */
export function BusinessCard() {
  const s = useSettings();
  const { pick, lang } = useLang();
  return (
    <div className="relative overflow-hidden rounded-3xl border border-lime/30 bg-[linear-gradient(135deg,oklch(0.2_0.02_80),oklch(0.13_0.004_80)_60%)] p-8 glow">
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-lime/15" aria-hidden />
      <div className="absolute -right-6 -top-6 h-36 w-36 rounded-full border border-lime/20" aria-hidden />
      <div className="relative flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img src={s.logo_url || "/logo-mark.png"} alt="" className="h-16 w-auto" />
          <div>
            <div className="font-display text-3xl tracking-[0.08em] text-gold">{s.business_name.toUpperCase()}</div>
            <div className="text-[10px] font-semibold tracking-[0.42em] text-lime/80">ATV QUAD BIKE BD</div>
          </div>
        </div>
        {s.owner_name && (
          <div className="text-right">
            <div className="font-display text-2xl tracking-wide text-gold">{s.owner_name}</div>
            <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{lang === "bn" ? "স্বত্বাধিকারী" : "Proprietor"}</div>
          </div>
        )}
      </div>
      <div className="gold-line relative my-7" />
      <div className="relative grid gap-4 text-sm sm:grid-cols-2">
        <Row href={telLink(s.phone)} icon={<Phone className="h-4 w-4" />}>{s.phone}</Row>
        {s.whatsapp && <Row href={whatsappLink(s.whatsapp)} icon={<WhatsAppIcon className="h-4 w-4" />}>WhatsApp</Row>}
        {s.email && <Row href={`mailto:${s.email}`} icon={<Mail className="h-4 w-4" />}>{s.email}</Row>}
        <Row href={s.facebook} icon={<FacebookIcon className="h-4 w-4" />}>ATV Quad Bike BD / {s.business_name}</Row>
        <div className="sm:col-span-2">
          <Row href={s.map_link} icon={<MapPin className="h-4 w-4" />}>{pick(s, "address")}</Row>
        </div>
      </div>
      <SocialLinks s={s} className="relative mt-7" />
    </div>
  );
}
