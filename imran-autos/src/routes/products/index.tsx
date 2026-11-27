import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Loading, PageHeader, ProductCard, SetupNotice } from "@/components/common";
import { useProducts } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import type { ProductStatus } from "@/lib/types";

export const Route = createFileRoute("/products/")({
  validateSearch: (s: Record<string, unknown>) => ({ cat: typeof s.cat === "string" ? s.cat : undefined }),
  head: () => ({ meta: [{ title: "Products — Imran Autos" }] }),
  component: ProductsPage,
});

const STATUSES: ProductStatus[] = ["in_stock", "new_arrival", "coming_soon", "out_of_stock"];

function ProductsPage() {
  const { t, pick } = useLang();
  const { data: products = [], isLoading } = useProducts();
  const search = Route.useSearch();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<ProductStatus | "all">("all");
  const [cat, setCat] = useState(search.cat ?? "all");

  const categories = useMemo(() => Array.from(new Set(products.map((p) => p.category))).sort(), [products]);
  const shown = products.filter((p) => {
    if (status !== "all" && p.status !== status) return false;
    if (cat !== "all" && p.category !== cat) return false;
    if (q) {
      const hay = `${p.name_en} ${p.name_bn ?? ""} ${p.category} ${pick(p, "short")}`.toLowerCase();
      if (!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  });

  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active ? "bg-lime text-ink" : "border border-border bg-card hover:border-lime/40 hover:text-lime"}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SetupNotice />
      <PageHeader eyebrow="ATV · UTV · Go-Kart · Golf Cart" title={t("products")} />

      <div className="mt-8 flex flex-col gap-4">
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("search")}
            className="w-full rounded-full border border-border bg-card py-3 pl-11 pr-4 text-sm outline-none focus:border-lime"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={chip(status === "all")} onClick={() => setStatus("all")}>{t("all")}</button>
          {STATUSES.map((s) => (
            <button key={s} type="button" className={chip(status === s)} onClick={() => setStatus(s)}>
              {t(s)} ({products.filter((p) => p.status === s).length})
            </button>
          ))}
        </div>
        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2">
            <button type="button" className={chip(cat === "all")} onClick={() => setCat("all")}>{t("all")}</button>
            {categories.map((c) => (
              <button key={c} type="button" className={chip(cat === c)} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-10">
        {isLoading ? (
          <Loading />
        ) : shown.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border p-12 text-center text-muted-foreground">
            {t("nothing")}{" "}
            <button type="button" className="font-semibold underline" onClick={() => { setQ(""); setStatus("all"); setCat("all"); }}>
              {t("reset")}
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shown.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
