import { createFileRoute } from "@tanstack/react-router";
import { Inbox } from "@/components/admin-inbox";
import type { Booking } from "@/lib/types";

export const Route = createFileRoute("/admin/bookings")({ component: AdminBookings });

function AdminBookings() {
  return (
    <Inbox<Booking>
      title="Bookings"
      table="bookings"
      statuses={["new", "confirmed", "completed", "cancelled"]}
      intro="Showroom visits / test rides customers asked for."
      details={(b) => (
        <div className="space-y-1">
          <div><b>{b.product_name ?? "Any vehicle"}</b></div>
          <div className="text-muted-foreground">📅 {b.preferred_date ?? "any day"} {b.preferred_time ?? ""}</div>
          {b.notes && <div className="whitespace-pre-line text-muted-foreground">“{b.notes}”</div>}
        </div>
      )}
    />
  );
}
