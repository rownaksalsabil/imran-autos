import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BusinessCard } from "@/components/business-card";
import { FacebookFeed, MapEmbed, PageHeader } from "@/components/common";
import { Reveal } from "@/components/reveal";
import { useSettings } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — Imran Autos" }] }),
  component: AboutPage,
});

function AboutPage() {
  const s = useSettings();
  const { t, pick, lang } = useLang();
  const bn = lang === "bn";
  return (
    <div className="relative">
      <div className="absolute inset-x-0 top-0 h-[520px] grid-bg opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <PageHeader eyebrow="ATV Quad Bike BD" title={<>{t("about")} <span className="text-gold">{s.business_name}</span></>}>
            <p className="whitespace-pre-line text-lg leading-relaxed text-cream/80">{pick(s, "about")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink">
                {t("browse")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/contact" className="rounded-full border border-lime/50 px-6 py-3.5 text-sm font-semibold text-lime hover:bg-lime/10">
                {t("contact")}
              </Link>
            </div>
          </PageHeader>
          <div className="relative mx-auto grid aspect-square w-full max-w-[420px] place-items-center rounded-full border border-lime/20 bg-[radial-gradient(circle_at_50%_40%,oklch(0.24_0.03_80),transparent_70%)]">
            <div className="absolute inset-6 rounded-full border border-dashed border-lime/15" />
            <img src={s.logo_url || "/logo-mark.png"} alt="Imran Autos" className="float w-2/3" />
          </div>
        </div>

        <div className="mt-24 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-lime">{bn ? "যোগাযোগ কার্ড" : "Business card"}</div>
            <BusinessCard />
            <div className="mt-6 h-[320px]">
              <MapEmbed query={s.map_query} className="grayscale-[0.4] invert-[0.88] hue-rotate-180" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-lime">{t("onFacebook")}</div>
            <FacebookFeed pageUrl={s.facebook} height={720} />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
