import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Imran's Autos" },
      { name: "description", content: "The story behind Imran's Autos — a family shop turning riders into a community since 2013." },
      { property: "og:title", content: "About — Imran's Autos" },
      { property: "og:description", content: "Family-run since 2013. Trail-tested. Community-loved." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Our story</div>
          <h1 className="mt-2 font-display text-6xl sm:text-8xl leading-[0.9]">Built by riders,<br />for riders.</h1>
          <p className="mt-6 text-muted-foreground">
            Imran's Autos started in a two-car garage in 2013 with one used ATV and a dream. Twelve years later, we're the go-to for adventure and electric two/four-wheelers in Bangladesh.
          </p>
          <Link to="/contact" className="mt-6 inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-lime hover:scale-105 transition-transform">
            Visit our showroom
          </Link>
        </div>

        <div className="space-y-6">
          {[
            { year: "2013", title: "One garage, one ATV", body: "Imran fixes up a used quad and takes it to his first trail day. Friends want in." },
            { year: "2016", title: "First showroom", body: "We open in Dhaka with 8 ATVs and a promise: honest service, no upsell." },
            { year: "2020", title: "Electric era", body: "We add electric scooters to help riders commute cheaper and cleaner." },
            { year: "2024", title: "Community first", body: "Weekend group rides, kids' safety camps, and a workshop that welcomes anyone." },
          ].map((m) => (
            <div key={m.year} className="rounded-3xl border border-border bg-card p-8 transition-all hover:shadow-xl">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-4xl text-lime bg-ink px-3 py-1 rounded-lg">{m.year}</span>
                <h3 className="font-display text-2xl">{m.title}</h3>
              </div>
              <p className="mt-4 text-muted-foreground">{m.body}</p>
            </div>
          ))}

          <div className="grid grid-cols-3 gap-4 rounded-3xl bg-ink p-8 text-cream">
            {[
              { k: "12+", v: "Years" },
              { k: "2.4k", v: "Riders" },
              { k: "40+", v: "Models" },
            ].map((s) => (
              <div key={s.v} className="text-center">
                <div className="font-display text-5xl text-lime">{s.k}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-cream/60">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
