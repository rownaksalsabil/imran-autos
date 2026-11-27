import { Phone, Trash2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { telLink, useAdminList, useDeleteRow, useSaveRow, whatsappLink } from "@/lib/data";
import { Loading } from "./common";
import { WhatsAppIcon } from "./common";

type InboxRow = {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  status: string;
  admin_reply: string | null;
  created_at: string;
};

function InboxItem<T extends InboxRow>({
  row,
  statuses,
  table,
  details,
}: {
  row: T;
  statuses: string[];
  table: string;
  details: ReactNode;
}) {
  const save = useSaveRow(table);
  const del = useDeleteRow(table);
  const [status, setStatus] = useState(row.status);
  const [reply, setReply] = useState(row.admin_reply ?? "");
  const [busy, setBusy] = useState(false);
  const changed = status !== row.status || reply !== (row.admin_reply ?? "");

  return (
    <div className={`rounded-3xl border p-5 ${row.status === "new" ? "border-lime bg-lime/10" : "border-border bg-card"}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="font-semibold">{row.name}</div>
          <div className="text-xs text-muted-foreground">
            {new Date(row.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
            {row.email ? ` · ${row.email}` : ""}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {row.phone && (
            <>
              <a href={telLink(row.phone)} className="flex items-center gap-1 rounded-full bg-lime px-3 py-1.5 text-xs font-semibold text-ink">
                <Phone className="h-3.5 w-3.5" /> {row.phone}
              </a>
              <a
                href={whatsappLink(row.phone.replace(/^0/, "880"))}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-semibold"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp
              </a>
            </>
          )}
        </div>
      </div>

      <div className="mt-3 text-sm">{details}</div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[180px_1fr]">
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-2xl border border-border bg-background px-3 py-2 text-sm font-semibold">
          {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <textarea
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          rows={2}
          placeholder="Reply to the customer (they see it under “My account”)…"
          className="rounded-2xl border border-border bg-background px-3 py-2 text-sm"
        />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          disabled={!changed || busy}
          onClick={async () => {
            setBusy(true);
            try {
              await save({ id: row.id, status, admin_reply: reply || null });
              toast.success("Saved");
            } catch (err) {
              toast.error((err as Error).message);
            } finally {
              setBusy(false);
            }
          }}
          className="rounded-full bg-lime px-5 py-2 text-sm font-semibold text-ink disabled:opacity-40"
        >
          Save
        </button>
        <button
          type="button"
          onClick={async () => {
            if (!window.confirm("Delete this for good?")) return;
            await del(row.id);
            toast.success("Deleted");
          }}
          className="ml-auto grid h-9 w-9 place-items-center rounded-full border border-border text-red-600"
          aria-label="Delete"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function Inbox<T extends InboxRow>({
  title,
  table,
  statuses,
  details,
  intro,
}: {
  title: string;
  table: string;
  statuses: string[];
  details: (row: T) => ReactNode;
  intro?: string;
}) {
  const { data = [], isLoading } = useAdminList<T>(table);
  const [filter, setFilter] = useState<string>("open");
  const closed = new Set(["completed", "cancelled", "delivered", "closed"]);
  const shown = data.filter((r) => (filter === "all" ? true : filter === "open" ? !closed.has(r.status) : r.status === filter));

  return (
    <div>
      <h1 className="font-display text-5xl">{title}</h1>
      {intro && <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{intro}</p>}
      <div className="mt-6 flex flex-wrap gap-2">
        {["open", ...statuses, "all"].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            className={`rounded-full px-4 py-2 text-xs font-semibold uppercase ${filter === s ? "bg-lime text-ink" : "border border-border bg-card"}`}
          >
            {s} ({s === "all" ? data.length : s === "open" ? data.filter((r) => !closed.has(r.status)).length : data.filter((r) => r.status === s).length})
          </button>
        ))}
      </div>
      <div className="mt-6 space-y-4">
        {isLoading ? <Loading /> : shown.length === 0 ? <p className="text-muted-foreground">Nothing here.</p> : null}
        {shown.map((r) => (
          <InboxItem key={`${r.id}-${r.status}-${r.admin_reply}`} row={r} statuses={statuses} table={table} details={details(r)} />
        ))}
      </div>
    </div>
  );
}
