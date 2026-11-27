import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { ContentManager } from "@/components/admin-kit";
import { Stars } from "@/components/common";
import { useSaveRow } from "@/lib/data";
import type { Review } from "@/lib/types";

export const Route = createFileRoute("/admin/reviews")({ component: AdminReviews });

function Approve({ r }: { r: Review }) {
  const save = useSaveRow("reviews");
  return (
    <button
      type="button"
      onClick={async () => {
        await save({ id: r.id, is_published: !r.is_published });
        toast.success(r.is_published ? "Hidden" : "Approved — now on the website");
      }}
      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${r.is_published ? "border border-border" : "bg-lime text-ink"}`}
    >
      {r.is_published ? "Hide" : "Approve"}
    </button>
  );
}

function AdminReviews() {
  return (
    <ContentManager<Review>
      title="Reviews"
      table="reviews"
      intro="Customer reviews from the website wait here until you approve them. You can also add a real review a customer gave you on Facebook or Google (with their permission)."
      blank={{ name: "", rating: 5, body: "", source: "facebook", is_published: true }}
      fields={[
        { name: "name", label: "Customer name", type: "text", required: true },
        { name: "rating", label: "Stars", type: "select", options: [5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: "★".repeat(n) })) },
        { name: "product_name", label: "Vehicle (optional)", type: "text" },
        { name: "source", label: "Where it came from", type: "select", options: ["website", "facebook", "google", "in person"].map((v) => ({ value: v, label: v })) },
        { name: "body", label: "Review", type: "textarea" },
        { name: "is_published", label: "Visible on the website", type: "checkbox" },
      ]}
      renderRow={(r) => (
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 font-semibold">{r.name} <Stars n={Number(r.rating)} /></div>
            <div className="line-clamp-2 text-sm text-muted-foreground">{r.body}</div>
            <div className="text-xs text-muted-foreground">{r.source} · {new Date(r.created_at).toLocaleDateString()}</div>
          </div>
          <Approve r={r} />
        </div>
      )}
    />
  );
}
