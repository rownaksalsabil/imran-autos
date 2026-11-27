import { createFileRoute, Link } from "@tanstack/react-router";
import { useAdminList } from "@/lib/data";
import type { Booking, Message, Order, Product, Review } from "@/lib/types";

export const Route = createFileRoute("/admin/")({ component: Dashboard });

function Tile({ to, n, label, alert }: { to: string; n: number; label: string; alert?: boolean }) {
  return (
    <Link to={to} className={`rounded-3xl border p-6 transition-transform hover:-translate-y-0.5 ${alert && n > 0 ? "border-lime bg-lime text-ink" : "border-border bg-card"}`}>
      <div className="font-display text-6xl leading-none">{n}</div>
      <div className="mt-2 text-sm font-semibold">{label}</div>
    </Link>
  );
}

function Dashboard() {
  const { data: orders = [] } = useAdminList<Order>("orders");
  const { data: bookings = [] } = useAdminList<Booking>("bookings");
  const { data: messages = [] } = useAdminList<Message>("messages");
  const { data: reviews = [] } = useAdminList<Review>("reviews");
  const { data: products = [] } = useAdminList<Product>("products");

  const count = (s: string) => products.filter((p) => p.status === s).length;

  return (
    <div>
      <h1 className="font-display text-5xl">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">Green boxes need your attention.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Tile to="/admin/orders" n={orders.filter((o) => o.status === "new").length} label="New orders" alert />
        <Tile to="/admin/bookings" n={bookings.filter((b) => b.status === "new").length} label="New bookings" alert />
        <Tile to="/admin/messages" n={messages.filter((m) => m.status === "new").length} label="Unanswered messages" alert />
        <Tile to="/admin/reviews" n={reviews.filter((r) => !r.is_published).length} label="Reviews waiting for approval" alert />
      </div>

      <h2 className="mt-12 font-display text-3xl">Stock</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Tile to="/admin/products" n={count("in_stock")} label="In stock" />
        <Tile to="/admin/products" n={count("new_arrival")} label="New launch" />
        <Tile to="/admin/products" n={count("coming_soon")} label="Coming soon" />
        <Tile to="/admin/products" n={count("out_of_stock")} label="Out of stock" />
      </div>

      <div className="mt-12 rounded-3xl border border-border bg-card p-6 text-sm">
        <div className="font-display text-2xl">Quick guide</div>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li><b>Stock or price changed?</b> Products &amp; stock → pencil icon → change Status / Price → Save.</li>
          <li><b>New vehicle?</b> Products &amp; stock → Add new → add photos, price, specs → Save.</li>
          <li><b>Posted a video on YouTube / Facebook / TikTok / Instagram?</b> Copy its link → Videos → Add new → paste → Save.</li>
          <li><b>Customer waiting?</b> Orders / Bookings / Messages → write a reply and change the status. The customer sees it under “My account”.</li>
          <li><b>Phone, address, hours, logo, social links:</b> Shop info &amp; links.</li>
        </ul>
      </div>
    </div>
  );
}
