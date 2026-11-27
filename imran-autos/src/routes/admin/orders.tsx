import { createFileRoute } from "@tanstack/react-router";
import { Inbox } from "@/components/admin-inbox";
import type { Order } from "@/lib/types";

export const Route = createFileRoute("/admin/orders")({ component: AdminOrders });

function AdminOrders() {
  return (
    <Inbox<Order>
      title="Orders"
      table="orders"
      statuses={["new", "contacted", "confirmed", "delivered", "cancelled"]}
      intro="Order requests from logged-in customers. No money is taken online: call the customer, agree price, payment and delivery, then update the status."
      details={(o) => (
        <div className="space-y-1">
          <div><b>{o.product_name ?? "—"}</b> × {o.quantity}</div>
          {o.address && <div className="whitespace-pre-line text-muted-foreground">📍 {o.address}</div>}
          {o.notes && <div className="whitespace-pre-line text-muted-foreground">“{o.notes}”</div>}
        </div>
      )}
    />
  );
}
