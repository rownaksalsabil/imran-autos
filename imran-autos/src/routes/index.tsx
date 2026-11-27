import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Phone, Ship, Store, Truck, UserRound } from "lucide-react";
import { BusinessCard } from "@/components/business-card";
import {
  FacebookFeed,
  FacebookIcon,
  Loading,
  MapEmbed,
  ProductCard,
  SectionTitle,
  SetupNotice,
  SocialLinks,
  VideoEmbed,
  WhatsAppIcon,
} from "@/components/common";
import { Reveal } from "@/components/reveal";
import { telLink, usePosts, useProducts, useSettings, useVideos, whatsappLink } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/")({ component: Home });

const CATEGORIES: { key: string; en: string; bn: string }[] = [
  { key: "ATV", en: "ATV Quad Bikes", bn: "এটিভি কোয়াড বাইক" },
  { key: "UTV", en: "UTVs", bn: "ইউটিভি" },
  { key: "Go-Kart", en: "Go-Karts", bn: "গো-কার্ট" },
  { key: "Golf Cart", en: "Golf Carts", bn: "গলফ কার্ট" },
  { key: "Jeep / UTV", en: "Mini Jeeps", bn: "মিনি জিপ" },
  { key: "E-Scooter", en: "Electric Scooters & Buggies", bn: "ইলেকট্রিক স্কুটার ও বাগি" },
];

function Home() {
  const s = useSettings();
  const { t, pick, lang } = useLang();
  const bn = lang === "bn";
  const { data: products = [], isLoading } = useProducts();
  const { data: videos = [] } = useVideos();
  const { data: posts = [] } = usePosts();

  const featured = products.filter((p) => p.featured);
  const showcase = (featured.length ? featured : products.filter((p) => p.status !== "coming_soon")).slice(0, 6);
  const coming = products.filter((p) => p.status === "coming_soon" || p.status === "new_arrival").slice(0, 3);
  const heroImg = s.hero_image_url || showcase.find((p) => p.images[0])?.images[0];
  const inStock = products.filter((p) => p.status === "in_stock").length;

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative -mt-[68px] flex min-h-[100svh] items-center overflow-hidden pt-[68px]">
        <div className="absolute inset-0 grid-bg" aria-hidden />
        <div className="absolute -right-48 top-1/4 h-[640px] w-[640px] rounded-full bg-lime/15 blur-[120px]" aria-hidden />
        <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-gold-2/10 blur-[100px]" aria-hidden />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
          <div className="fade-up">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-lime">
              <span className="h-px w-12 bg-lime" /> ATV Quad Bike BD
            </div>
            <h1 className="mt-6 font-display text-[22vw] leading-[0.82] tracking-wide sm:text-[9rem] lg:text-[10.5rem]">
              <span className="block text-gold shine">IMRAN</span>
              <span className="block">AUTOS</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg text-cream/75">{pick(s, "tagline")}</p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-semibold text-ink transition-transform hover:scale-105"
              >
                {t("browse")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a href={telLink(s.phone)} className="inline-flex items-center gap-2 rounded-full border border-lime/50 px-7 py-4 text-sm font-semibold text-lime hover:bg-lime/10">
                <Phone className="h-4 w-4" /> {t("callNow")}
              </a>
              {s.whatsapp && (
                <a
                  href={whatsappLink(s.whatsapp)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-4 text-sm font-semibold hover:border-lime/50"
                >
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </a>
              )}
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border text-sm sm:grid-cols-3">
              <Stat value={isLoading ? "–" : String(inStock)} label={bn ? "মডেল স্টকে" : "models in stock"} />
              <Stat value="64" label={bn ? "জেলায় ডেলিভারি" : "districts we deliver to"} />
              <Stat value={bn ? "ঢাকা" : "Dhaka"} label={bn ? "শোরুম, মোহাম্মদপুর" : "showroom, Mohammadpur"} className="col-span-2 sm:col-span-1" />
            </div>
          </div>

          {/* emblem / hero photo with a spinning text ring */}
          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full animate-[spin_40s_linear_infinite] motion-reduce:animate-none" aria-hidden>
              <defs>
                <path id="ring" d="M250,250 m-225,0 a225,225 0 1,1 450,0 a225,225 0 1,1 -450,0" />
              </defs>
              <text className="fill-lime/70 font-display" style={{ fontSize: 26, letterSpacing: 10 }}>
                <textPath href="#ring">IMPORT • SUPPLY • ATV • UTV • GO-KART • GOLF CART • OFF-ROAD •</textPath>
              </text>
            </svg>
            <div className="absolute inset-[12%] overflow-hidden rounded-full border border-lime/30 bg-[radial-gradient(circle_at_50%_40%,oklch(0.24_0.03_80),oklch(0.12_0.004_80)_70%)] glow">
              {heroImg ? (
                <img src={heroImg} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full place-items-center">
                  <img src="/logo-mark.png" alt="Imran Autos" className="float w-[68%] drop-shadow-[0_25px_40px_oklch(0.8_0.115_82/0.35)]" />
                </div>
              )}
            </div>
          </div>
        </div>

        <a href="#vehicles" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:flex">
          <span className="relative h-9 w-5 rounded-full border border-lime/40">
            <span className="scroll-dot absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-lime" />
          </span>
          Scroll
        </a>
      </section>

      {/* ============ MARQUEE ============ */}
      <div className="overflow-hidden border-y border-lime/15 bg-ink py-5">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-4xl tracking-wider">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-10" aria-hidden={k === 1}>
              {["ATV", "UTV", "GO-KART", "GOLF CART", "MINI JEEP", "E-SCOOTER", "ELECTRIC BUGGY", "OFF-ROAD"].map((w, i) => (
                <span key={w} className={i % 2 ? "outline-text" : "text-gold"}>
                  {w} <span className="text-lime/40">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="pt-10">
          <SetupNotice />
        </div>

        {/* ============ 01 WHAT WE IMPORT ============ */}
        <section className="mt-24">
          <Reveal>
            <SectionTitle n="01" label={bn ? "আমরা যা আনি" : "What we import"} title={bn ? "সব ধরনের অফ-রোড গাড়ি" : "Every kind of off-road fun"} />
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c, i) => {
              const count = products.filter((p) => p.category === c.key).length;
              return (
                <Reveal key={c.key} delay={i * 70}>
                  <Link
                    to="/products"
                    search={{ cat: c.key }}
                    className="group relative flex h-full min-h-[170px] flex-col justify-between bg-card p-7 transition-colors hover:bg-ink"
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-display text-lg text-lime/60">0{i + 1}</span>
                      <ArrowUpRight className="h-5 w-5 text-lime opacity-0 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100" />
                    </div>
                    <div>
                      <h3 className="font-display text-3xl tracking-wide transition-colors group-hover:text-lime">{bn ? c.bn : c.en}</h3>
                      {count > 0 && (
                        <div className="mt-1 text-xs text-muted-foreground">
                          {count} {bn ? "টি মডেল" : count === 1 ? "model" : "models"}
                        </div>
                      )}
                    </div>
                    <span className="absolute inset-x-7 bottom-0 h-px origin-left scale-x-0 bg-lime transition-transform duration-500 group-hover:scale-x-100" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ============ 02 FEATURED ============ */}
        <section id="vehicles" className="mt-32 scroll-mt-24">
          <Reveal>
            <SectionTitle n="02" label={t("featured")} title={bn ? "শোরুমে যা আছে" : "On the showroom floor"} action={<ViewAll to="/products" />} />
          </Reveal>
          {isLoading ? (
            <Loading />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {showcase.map((p, i) => (
                <Reveal key={p.id} delay={i * 80}>
                  <ProductCard p={p} />
                </Reveal>
              ))}
            </div>
          )}
        </section>

        {/* ============ 03 NEW + COMING ============ */}
        {coming.length > 0 && (
          <section className="mt-32">
            <Reveal>
              <SectionTitle n="03" label={`${t("new_arrival")} / ${t("coming_soon")}`} title={bn ? "নতুন কী আসছে" : "Fresh off the ship"} action={<ViewAll to="/products" />} />
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {coming.map((p, i) => (
                <Reveal key={p.id} delay={i * 80}>
                  <ProductCard p={p} />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* ============ 04 WHY US ============ */}
        <section className="mt-32">
          <Reveal>
            <SectionTitle n="04" label={bn ? "কেন আমরা" : "Why Imran Autos"} title={bn ? "সরাসরি আমদানিকারক" : "Straight from the importer"} />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { Icon: Ship, en: ["We import it ourselves", "Vehicles come in directly, so we can tell you exactly what's arriving and when."], bn: ["আমরা নিজেরাই আমদানি করি", "সরাসরি আমদানি, তাই কী কখন আসছে আমরা সঠিকভাবে জানাতে পারি।"] },
              { Icon: Store, en: ["See it before you buy", "Come to the Mohammadpur showroom, sit on it, start it, test it."], bn: ["কেনার আগে দেখুন", "মোহাম্মদপুর শোরুমে এসে গাড়ি দেখুন, বসুন, চালিয়ে দেখুন।"] },
              { Icon: Truck, en: ["Delivery nationwide", "We send vehicles anywhere in Bangladesh (delivery cost extra)."], bn: ["সারা দেশে ডেলিভারি", "বাংলাদেশের যেকোনো জায়গায় পাঠাই (ডেলিভারি খরচ আলাদা)।"] },
              { Icon: UserRound, en: ["Talk to the owner", "Call or WhatsApp and speak to the people who actually sell the vehicles."], bn: ["সরাসরি মালিকের সাথে কথা", "ফোন বা হোয়াটসঅ্যাপে সরাসরি আমাদের সাথে কথা বলুন।"] },
            ].map(({ Icon, en, bn: b }, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="group h-full rounded-3xl border border-border bg-card p-7 transition-colors hover:border-lime/40">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-lime/30 text-lime transition-colors group-hover:bg-lime group-hover:text-ink">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl tracking-wide">{bn ? b[0] : en[0]}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{bn ? b[1] : en[1]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============ 05 VIDEOS ============ */}
        {videos.length > 0 && (
          <section className="mt-32">
            <Reveal>
              <SectionTitle n="05" label="Vlog" title={t("latestVideos")} action={<ViewAll to="/videos" />} />
            </Reveal>
            <div className="grid items-start gap-6 md:grid-cols-3">
              {videos.slice(0, 3).map((v, i) => (
                <Reveal key={v.id} delay={i * 80}>
                  <VideoEmbed url={v.url} title={pick(v, "title")} />
                  {pick(v, "title") && <div className="mt-3 font-semibold">{pick(v, "title")}</div>}
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* ============ 06 NEWS ============ */}
        {posts.length > 0 && (
          <section className="mt-32">
            <Reveal>
              <SectionTitle n="06" label={bn ? "খবর" : "Journal"} title={t("latestNews")} action={<ViewAll to="/blog" />} />
            </Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              {posts.slice(0, 3).map((p, i) => (
                <Reveal key={p.id} delay={i * 80}>
                  <Link to="/blog/$id" params={{ id: p.id }} className="group block overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-lime/40">
                    <div className="aspect-video overflow-hidden bg-ink">
                      {p.cover_image ? (
                        <img src={p.cover_image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                      ) : (
                        <div className="grid h-full place-items-center"><img src="/logo-mark.png" alt="" className="w-24 opacity-40" /></div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-lime/80">
                        {p.kind} · {new Date(p.published_at).toLocaleDateString()}
                      </div>
                      <h3 className="mt-2 font-display text-2xl tracking-wide group-hover:text-lime">{pick(p, "title")}</h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* ============ 07 CONTACT CARD + FACEBOOK + MAP ============ */}
        <section className="mt-32">
          <Reveal>
            <SectionTitle n="07" label={t("visitUs")} title={bn ? "দেখা হবে শোরুমে" : "Meet us at the showroom"} />
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <BusinessCard />
              <div className="mt-6 h-[300px]">
                <MapEmbed query={s.map_query} className="grayscale-[0.4] invert-[0.88] hue-rotate-180" />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-lime">
                <FacebookIcon className="h-4 w-4" /> {t("onFacebook")}
              </div>
              <FacebookFeed pageUrl={s.facebook} height={620} />
            </Reveal>
          </div>
        </section>
      </div>
    </>
  );
}

function Stat({ value, label, className = "" }: { value: string; label: string; className?: string }) {
  return (
    <div className={`bg-background/80 p-4 backdrop-blur ${className}`}>
      <div className="font-display text-3xl text-gold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function ViewAll({ to }: { to: string }) {
  const { t } = useLang();
  return (
    <Link to={to} className="group flex items-center gap-2 rounded-full border border-lime/40 px-5 py-2.5 text-sm font-semibold text-lime hover:bg-lime hover:text-ink">
      {t("viewAll")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
