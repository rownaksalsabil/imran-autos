import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight, MapPin, Phone, Truck } from "lucide-react";
import { FacebookFeed, Loading, MapEmbed, ProductCard, SetupNotice, SocialLinks, VideoEmbed, WhatsAppIcon } from "@/components/common";
import { telLink, usePosts, useProducts, useSettings, useVideos, whatsappLink } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const s = useSettings();
  const { t, pick } = useLang();
  const { data: products = [], isLoading } = useProducts();
  const { data: videos = [] } = useVideos();
  const { data: posts = [] } = usePosts();

  const featured = products.filter((p) => p.featured);
  const showcase = (featured.length ? featured : products.filter((p) => p.status !== "coming_soon")).slice(0, 4);
  const coming = products.filter((p) => p.status === "coming_soon" || p.status === "new_arrival").slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-cream">
        <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-lime/20 blur-3xl" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="fade-up">
            <span className="inline-flex rounded-full border border-cream/20 bg-cream/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-lime">
              ATV Quad Bike BD
            </span>
            <h1 className="mt-6 font-display text-6xl leading-[0.9] tracking-tight sm:text-8xl">
              {s.business_name}
            </h1>
            <p className="mt-6 max-w-lg text-base text-cream/75 sm:text-lg">{pick(s, "tagline")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-105">
                {t("browse")} <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={telLink(s.phone)} className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-6 py-3.5 text-sm font-semibold">
                <Phone className="h-4 w-4" /> {s.phone}
              </a>
              {s.whatsapp && (
                <a href={whatsappLink(s.whatsapp)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-6 py-3.5 text-sm font-semibold">
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </a>
              )}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-cream/70">
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-lime" /> {pick(s, "address")}</span>
              <span className="flex items-center gap-2"><Truck className="h-4 w-4 text-lime" /> {t("delivery")}</span>
            </div>
            <SocialLinks s={s} className="mt-6 text-cream" />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-cream/10 bg-cream/5">
            {s.hero_image_url || showcase[0]?.images[0] ? (
              <img src={s.hero_image_url || showcase[0].images[0]} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full place-items-center font-display text-7xl text-cream/10">ATV · UTV · KART</div>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="pt-10"><SetupNotice /></div>

        {/* FEATURED */}
        <Section title={t("featured")} link="/products">
          {isLoading ? (
            <Loading />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {showcase.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </Section>

        {/* NEW + COMING SOON */}
        {coming.length > 0 && (
          <Section title={`${t("new_arrival")} / ${t("coming_soon")}`} link="/products">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {coming.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          </Section>
        )}

        {/* VIDEOS */}
        {videos.length > 0 && (
          <Section title={t("latestVideos")} link="/videos">
            <div className="grid gap-5 md:grid-cols-3">
              {videos.slice(0, 3).map((v) => (
                <div key={v.id}>
                  <VideoEmbed url={v.url} title={pick(v, "title")} />
                  {pick(v, "title") && <div className="mt-2 text-sm font-semibold">{pick(v, "title")}</div>}
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* NEWS */}
        {posts.length > 0 && (
          <Section title={t("latestNews")} link="/blog">
            <div className="grid gap-5 md:grid-cols-3">
              {posts.slice(0, 3).map((p) => (
                <Link key={p.id} to="/blog/$id" params={{ id: p.id }} className="group overflow-hidden rounded-3xl border border-border bg-card">
                  {p.cover_image && <img src={p.cover_image} alt="" className="aspect-video w-full object-cover" loading="lazy" />}
                  <div className="p-5">
                    <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                      {p.kind} · {new Date(p.published_at).toLocaleDateString()}
                    </div>
                    <h3 className="mt-1 font-display text-2xl group-hover:underline">{pick(p, "title")}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </Section>
        )}

        {/* FACEBOOK + MAP */}
        <section className="mt-20 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-5 font-display text-4xl">{t("onFacebook")}</h2>
            <FacebookFeed pageUrl={s.facebook} />
          </div>
          <div className="flex flex-col">
            <h2 className="mb-5 font-display text-4xl">{t("visitUs")}</h2>
            <MapEmbed query={s.map_query} className="flex-1" />
            <a href={s.map_link} target="_blank" rel="noreferrer" className="mt-3 text-sm font-semibold underline">
              {pick(s, "address")}
            </a>
          </div>
        </section>
      </div>
    </>
  );
}

function Section({ title, link, children }: { title: string; link: string; children: ReactNode }) {
  const { t } = useLang();
  return (
    <section className="mt-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="font-display text-4xl sm:text-5xl">{title}</h2>
        <Link to={link} className="flex items-center gap-1 text-sm font-semibold">
          {t("viewAll")} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      {children}
    </section>
  );
}
