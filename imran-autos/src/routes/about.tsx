import { createFileRoute, Link } from "@tanstack/react-router";
import { FacebookFeed, MapEmbed, PageHeader, SocialLinks } from "@/components/common";
import { useSettings } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — Imran Autos" }] }),
  component: AboutPage,
});

function AboutPage() {
  const s = useSettings();
  const { t, pick } = useLang();
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageHeader eyebrow="ATV Quad Bike BD" title={`${t("about")} ${s.business_name}`} />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="whitespace-pre-line text-lg leading-relaxed">{pick(s, "about")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products" className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-lime">{t("browse")}</Link>
            <Link to="/contact" className="rounded-full border border-ink px-6 py-3 text-sm font-semibold">{t("contact")}</Link>
          </div>
          <div className="mt-8">
            <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{t("followUs")}</div>
            <SocialLinks s={s} />
          </div>
          <div className="mt-10 h-[320px]">
            <MapEmbed query={s.map_query} />
          </div>
        </div>
        <FacebookFeed pageUrl={s.facebook} height={700} />
      </div>
    </div>
  );
}
