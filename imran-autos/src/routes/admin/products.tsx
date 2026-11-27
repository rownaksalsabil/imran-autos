import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { ContentManager, Hidden, type FieldDef } from "@/components/admin-kit";
import { StatusBadge } from "@/components/common";
import { formatPrice, useSaveRow } from "@/lib/data";
import { CATEGORIES, type Product, type ProductStatus } from "@/lib/types";

export const Route = createFileRoute("/admin/products")({ component: AdminProducts });

const STATUS_OPTIONS = [
  { value: "in_stock", label: "In stock" },
  { value: "new_arrival", label: "New launch" },
  { value: "coming_soon", label: "Coming soon" },
  { value: "out_of_stock", label: "Out of stock" },
];

const fields: FieldDef[] = [
  { name: "name_en", label: "Name (English)", type: "text", required: true },
  { name: "name_bn", label: "Name (বাংলা)", type: "text" },
  { name: "category", label: "Category", type: "select", options: CATEGORIES.map((c) => ({ value: c, label: c })) },
  { name: "status", label: "Stock status", type: "select", options: STATUS_OPTIONS },
  { name: "price", label: "Price (Tk) — leave empty to show “Call for price”", type: "number" },
  { name: "price_note", label: "Small text before the price (e.g. “From”)", type: "text" },
  { name: "images", label: "Photos", type: "images", folder: "products" },
  { name: "short_en", label: "One-line summary (English)", type: "text", full: true },
  { name: "short_bn", label: "One-line summary (বাংলা)", type: "text", full: true },
  { name: "specs", label: "Specifications (engine, battery, speed, seats…)", type: "specs" },
  { name: "description_en", label: "Full description (English)", type: "textarea" },
  { name: "description_bn", label: "Full description (বাংলা)", type: "textarea" },
  { name: "video_url", label: "Video link (YouTube / Facebook / TikTok / Instagram)", type: "url", full: true },
  { name: "featured", label: "Show on the home page", type: "checkbox" },
  { name: "is_published", label: "Visible on the website", type: "checkbox", help: "Untick to hide it without deleting." },
];

function QuickStatus({ p }: { p: Product }) {
  const save = useSaveRow("products");
  return (
    <select
      value={p.status}
      onChange={async (e) => {
        try {
          await save({ id: p.id, status: e.target.value as ProductStatus });
          toast.success("Stock updated");
        } catch (err) {
          toast.error((err as Error).message);
        }
      }}
      onClick={(e) => e.stopPropagation()}
      className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold"
      aria-label="Stock status"
    >
      {STATUS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

function AdminProducts() {
  return (
    <ContentManager<Product>
      title="Products & stock"
      table="products"
      fields={fields}
      order="sort_order"
      ascending
      sortable
      intro="Change stock straight from the list with the drop-down, or click the pencil to edit everything. Arrows change the order on the website."
      blank={{ name_en: "", category: "ATV", status: "in_stock", price: null, images: [], specs: [], featured: false, is_published: true, sort_order: Date.now() % 1_000_000 }}
      renderRow={(p) => (
        <div className="flex items-center gap-3">
          <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
            {p.images?.[0] && <img src={p.images[0]} alt="" className="h-full w-full object-cover" />}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate font-semibold">
              {p.name_en}
              <Hidden on={p.is_published} />
              {p.featured && <span className="ml-2 text-xs">★ home</span>}
            </div>
            <div className="text-xs text-muted-foreground">{p.category} · {formatPrice(p.price) ?? "Call for price"}</div>
            <StatusBadge status={p.status} className="mt-1 sm:hidden" />
          </div>
          <div className="hidden sm:block"><QuickStatus p={p} /></div>
        </div>
      )}
    />
  );
}
