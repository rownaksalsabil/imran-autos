import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { products, formatPrice, type Product } from "@/lib/products";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Imran's Autos" },
      { name: "description", content: "Browse ATVs and electric scooters. Filter by category and find your ride." },
      { property: "og:title", content: "Products — Imran's Autos" },
      { property: "og:description", content: "Browse ATVs and electric scooters at Imran's Autos." },
    ],
  }),
  component: ProductsPage,
});

type Filter = "all" | "atv" | "scooter";

function ProductsPage() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (filter !== "all" && p.category !== filter) return false;
      if (q && !p.name.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, filter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <header className="max-w-2xl">
        <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">The lineup</div>
        <h1 className="mt-2 font-display text-6xl sm:text-7xl leading-none">All rides.</h1>
        <p className="mt-4 text-muted-foreground">
          Filter by category, search by name, and reserve a test ride when you spot The One.
        </p>
      </header>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search rides…"
            className="w-full rounded-full border border-border bg-card py-3 pl-11 pr-4 text-sm outline-none transition-all focus:border-ink focus:ring-2 focus:ring-ink/10"
            aria-label="Search products"
          />
        </div>
        <div role="tablist" aria-label="Filter by category" className="inline-flex rounded-full border border-border bg-card p-1">
          {(["all", "atv", "scooter"] as Filter[]).map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition-colors ${
                filter === f ? "bg-ink text-lime" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {f === "all" ? "All" : f === "atv" ? "ATVs" : "Scooters"}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "ride" : "rides"}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-16 rounded-3xl border border-dashed border-border p-16 text-center">
          <div className="font-display text-4xl">Nothing matches</div>
          <p className="mt-2 text-sm text-muted-foreground">Try a different search or clear the filters.</p>
          <button
            onClick={() => { setQ(""); setFilter("all"); }}
            className="mt-4 rounded-full bg-ink px-5 py-2 text-sm font-semibold text-lime"
          >
            Reset
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      )}
    </div>
  );
}

function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group flex flex-col rounded-3xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-linear-to-br from-muted to-ink/10 grid place-items-center">
        {p.tag && (
          <span className="absolute top-3 left-3 rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-lime">
            {p.tag}
          </span>
        )}
        <span className="font-display text-6xl text-ink/20 uppercase transition-transform group-hover:scale-110">
          {p.category === "atv" ? "ATV" : "E-Scoot"}
        </span>
      </div>
      <div className="mt-5 flex-1">
        <h3 className="font-display text-2xl">{p.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{p.blurb}</p>
        <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-border pt-4 text-center">
          <div>
            <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">Power</dt>
            <dd className="mt-0.5 font-semibold text-sm">{p.specs.power}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">Range</dt>
            <dd className="mt-0.5 font-semibold text-sm">{p.specs.range}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">Top</dt>
            <dd className="mt-0.5 font-semibold text-sm">{p.specs.top}</dd>
          </div>
        </dl>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <span className="font-display text-2xl">{formatPrice(p.price)}</span>
        <Link
          to="/booking"
          className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-lime hover:scale-105 transition-transform"
        >
          Book test ride
        </Link>
      </div>
    </article>
  );
}
