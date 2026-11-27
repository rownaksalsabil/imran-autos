import { createFileRoute } from "@tanstack/react-router";
import { Inbox } from "@/components/admin-inbox";
import type { Message } from "@/lib/types";

export const Route = createFileRoute("/admin/messages")({ component: AdminMessages });

function AdminMessages() {
  return (
    <Inbox<Message>
      title="Messages"
      table="messages"
      statuses={["new", "replied", "closed"]}
      intro="From the Contact page. Logged-in customers see your reply on their account page; for everyone else, call or WhatsApp them using the buttons."
      details={(m) => <p className="whitespace-pre-line">{m.message}</p>}
    />
  );
}
