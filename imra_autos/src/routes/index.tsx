import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Gauge, Shield, Sparkles, Wrench } from "lucide-react";
import { products, formatPrice } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Imran's Autos — Adventure ATVs & Electric Scooters" },
      { name: "description", content: "Explore Dhaka's most trusted lineup of ATVs and electric scooters. Book a ride, get financing, and roll out with confidence." },
      { property: "og:title", content: "Imran's Autos — Adventure ATVs & Electric Scooters" },
      { property: "og:description", content: "Trail-ready ATVs. Silent electric scooters. Family-run since day one." },
    ],
  }),
  component: Home,
});

function Home() {
  const featured = products.slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="relative -mt-[73px] overflow-hidden bg-ink text-cream">
        <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-lime/20 blur-3xl" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-4 pt-40 pb-24 sm:px-6 sm:pt-48 sm:pb-32">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div className="fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-lime">
                <Sparkles className="h-3.5 w-3.5" /> New 2026 lineup
              </span>
              <h1 className="mt-6 font-display text-6xl sm:text-8xl lg:text-9xl leading-[0.85] tracking-tight">
                Ride bold.<br />
                <span className="text-lime">Ride Imran's.</span>
              </h1>
              <p className="mt-6 max-w-lg text-base sm:text-lg text-cream/70">
                Trail-tested ATVs and city-ready electric scooters, hand-picked and serviced by a family that's been on two and four wheels for over a decade.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/products"
                  className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-105"
                >
                  Browse the lineup
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/booking"
                  className="inline-flex items-center rounded-full border border-cream/30 bg-transparent px-6 py-3 text-sm font-semibold text-cream hover:bg-cream/10 transition-colors"
                >
                  Book a test ride
                </Link>
              </div>

              <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-cream/10 pt-8 max-w-md">
                {[
                  { k: "12+", v: "Years riding" },
                  { k: "2.4k", v: "Happy owners" },
                  { k: "40+", v: "Models in stock" },
                ].map((s) => (
                  <div key={s.v}>
                    <dt className="font-display text-3xl text-lime">{s.k}</dt>
                    <dd className="mt-1 text-xs uppercase tracking-wider text-cream/60">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Hero card */}
            <div className="relative fade-up" style={{ animationDelay: "0.15s" }}>
              <div className="absolute inset-0 rotate-3 rounded-3xl bg-lime/20" aria-hidden />
              <div className="relative rounded-3xl bg-cream p-8 text-ink shadow-2xl">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Featured</div>
                    <div className="mt-1 font-display text-3xl">250cc Warrior</div>
                  </div>
                  <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-lime">In stock</span>
                </div>
                <div className="my-6 aspect-[4/3] w-full rounded-2xl bg-linear-to-br from-ink to-ink/70 grid place-items-center">
                  <span className="font-display text-7xl text-lime/90">ATV</span>
                </div>
                <div className="grid grid-cols-3 gap-4 border-t border-border pt-4 text-center">
                  <div>
                    <div className="text-xs text-muted-foreground">Engine</div>
                    <div className="font-display text-xl">250cc</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Top speed</div>
                    <div className="font-display text-xl">90 km/h</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Price</div>
                    <div className="font-display text-xl">2.1L</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="relative border-y border-cream/10 bg-ink/50 py-4 overflow-hidden">
          <div className="marquee-track flex gap-12 whitespace-nowrap font-display text-2xl text-cream/40">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex gap-12 shrink-0">
                {["Free delivery in Dhaka", "★", "0% financing available", "★", "1 year full warranty", "★", "Certified mechanics", "★"].map((t, j) => (
                  <span key={j}>{t}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { icon: Shield, title: "1-year warranty", body: "Every ride ships with full parts & labor coverage. Real service, no fine print." },
            { icon: Wrench, title: "In-house workshop", body: "Certified mechanics handle every tune-up, upgrade and emergency callout." },
            { icon: Gauge, title: "Test before you buy", body: "Book a 30-minute test ride at our Dhaka showroom, seven days a week." },
          ].map((f) => (
            <div key={f.title} className="rounded-3xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-lime text-ink">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-display text-2xl">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Fresh in stock</div>
            <h2 className="mt-2 font-display text-5xl sm:text-6xl">Popular rides</h2>
          </div>
          <Link to="/products" className="group inline-flex items-center gap-2 text-sm font-semibold">
            View all
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <article key={p.id} className="group rounded-3xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-linear-to-br from-muted to-ink/10 grid place-items-center">
                {p.tag && (
                  <span className="absolute top-3 left-3 rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-lime">
                    {p.tag}
                  </span>
                )}
                <span className="font-display text-5xl text-ink/20 uppercase transition-transform group-hover:scale-110">
                  {p.category === "atv" ? "ATV" : "E-Scoot"}
                </span>
              </div>
              <div className="mt-4">
                <h3 className="font-semibold">{p.name}</h3>
                <div className="mt-1 flex items-center justify-between">
                  <span className="font-display text-xl">{formatPrice(p.price)}</span>
                  <Link
                    to="/booking"
                    className="text-xs font-semibold underline underline-offset-4 hover:text-foreground text-muted-foreground"
                  >
                    Book →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-8 py-16 sm:px-16 sm:py-24 text-cream">
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-lime/20 blur-3xl" aria-hidden />
          <div className="relative grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div>
              <h2 className="font-display text-5xl sm:text-7xl leading-none">
                Your next ride<br />is one call away.
              </h2>
              <p className="mt-4 max-w-lg text-cream/70">
                Reserve a 30-minute test ride, no deposit needed. Financing plans start at 0% APR for qualified buyers.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link to="/booking" className="inline-flex items-center rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink hover:scale-105 transition-transform">
                Book a ride
              </Link>
              <Link to="/contact" className="inline-flex items-center rounded-full border border-cream/30 px-6 py-3 text-sm font-semibold hover:bg-cream/10 transition-colors">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
