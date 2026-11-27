import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";

export const Route = createFileRoute("/review")({
  head: () => ({
    meta: [
      { title: "Reviews — Imran's Autos" },
      { name: "description", content: "Real stories from riders who trusted Imran's Autos for their next adventure." },
      { property: "og:title", content: "Reviews — Imran's Autos" },
      { property: "og:description", content: "See what riders are saying about Imran's Autos." },
    ],
  }),
  component: ReviewPage,
});

const reviews = [
  { name: "Rakib H.", ride: "250cc Warrior", stars: 5, body: "Took it out to Sylhet on rough trails. Zero issues, incredible torque. Service team walked me through every setting." },
  { name: "Farhana K.", ride: "Electric Scooter Prime", stars: 5, body: "My daily commute is silent and cheap now. Charging at home is a breeze and the app tracks trips." },
  { name: "Sadia R.", ride: "Foldable E-Scooter", stars: 4, body: "Perfect for the metro-then-office life. Folds tiny, holds well. Wish it went a bit faster." },
  { name: "Imran M.", ride: "ATV Typhoon 200cc", stars: 5, body: "Weekend rides to Gazipur have become my favorite thing. Family-run team, treats you like a friend." },
  { name: "Nusrat A.", ride: "Mini ATV Kidster", stars: 5, body: "My 9 year old is safer than I expected. Speed limiter gives me peace of mind." },
  { name: "Tanvir S.", ride: "Cargo Scooter Express", stars: 4, body: "Runs my delivery business now. Payload is honest, battery lasts a full shift." },
];

function ReviewPage() {
  const avg = (reviews.reduce((s, r) => s + r.stars, 0) / reviews.length).toFixed(1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <header className="grid gap-6 md:grid-cols-[1.5fr_1fr] md:items-end">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Rider stories</div>
          <h1 className="mt-2 font-display text-6xl sm:text-7xl leading-none">Loved on<br/>every trail.</h1>
        </div>
        <div className="rounded-3xl bg-ink p-6 text-cream">
          <div className="flex items-center gap-3">
            <span className="font-display text-6xl text-lime">{avg}</span>
            <div>
              <div className="flex text-lime">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <div className="mt-1 text-xs text-cream/70">Based on {reviews.length} verified rides</div>
            </div>
          </div>
        </div>
      </header>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r, i) => (
          <article
            key={r.name}
            className="rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-xl fade-up"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div className="flex text-lime">
              {Array.from({ length: r.stars }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed">"{r.body}"</p>
            <div className="mt-5 border-t border-border pt-4">
              <div className="font-semibold">{r.name}</div>
              <div className="text-xs text-muted-foreground">{r.ride}</div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
