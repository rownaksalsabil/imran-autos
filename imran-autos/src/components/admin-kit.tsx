import { ArrowDown, ArrowUp, ImagePlus, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { useAdminList, useDeleteRow, useSaveRow } from "@/lib/data";
import { uploadMedia } from "@/lib/supabase";
import type { Spec } from "@/lib/types";
import { Field, Input, Loading, Select, SubmitButton, TextArea } from "./common";

// ------------------------------------------------------------------ field types
export type FieldDef =
  | { name: string; label: string; type: "text" | "number" | "url" | "date" | "datetime"; required?: boolean; help?: string; full?: boolean }
  | { name: string; label: string; type: "textarea"; rows?: number; help?: string }
  | { name: string; label: string; type: "select"; options: { value: string; label: string }[] }
  | { name: string; label: string; type: "checkbox"; help?: string }
  | { name: string; label: string; type: "image"; folder: string }
  | { name: string; label: string; type: "images"; folder: string }
  | { name: string; label: string; type: "specs" };

type Row = Record<string, unknown> & { id?: string };

// ------------------------------------------------------------------ uploads
export function ImageUpload({
  value,
  onChange,
  folder,
}: {
  value: string;
  onChange: (url: string) => void;
  folder: string;
}) {
  const [busy, setBusy] = useState(false);
  return (
    <div className="mt-2 flex items-center gap-3">
      {value ? (
        <div className="relative">
          <img src={value} alt="" className="h-24 w-32 rounded-xl border border-border object-cover" />
          <button type="button" onClick={() => onChange("")} className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-red-600 text-white">
            <X className="h-3 w-3" />
          </button>
        </div>
      ) : null}
      <label className="flex cursor-pointer items-center gap-2 rounded-full border border-dashed border-border px-4 py-2 text-sm font-semibold hover:bg-muted">
        <ImagePlus className="h-4 w-4" /> {busy ? "Uploading…" : value ? "Replace" : "Upload photo"}
        <input
          type="file"
          accept="image/*"
          hidden
          disabled={busy}
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            setBusy(true);
            try {
              onChange(await uploadMedia(file, folder));
            } catch (err) {
              toast.error((err as Error).message);
            } finally {
              setBusy(false);
              e.target.value = "";
            }
          }}
        />
      </label>
    </div>
  );
}

function ImagesUpload({ value, onChange, folder }: { value: string[]; onChange: (v: string[]) => void; folder: string }) {
  const [busy, setBusy] = useState(false);
  const move = (i: number, d: number) => {
    const a = [...value];
    const j = i + d;
    if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]];
    onChange(a);
  };
  return (
    <div className="mt-2">
      <div className="flex flex-wrap gap-3">
        {value.map((src, i) => (
          <div key={src} className="relative">
            <img src={src} alt="" className="h-24 w-32 rounded-xl border border-border object-cover" />
            {i === 0 && <span className="absolute bottom-1 left-1 rounded bg-lime px-1.5 text-[10px] font-semibold text-ink">MAIN</span>}
            <div className="absolute -right-2 -top-2 flex gap-1">
              <button type="button" onClick={() => move(i, -1)} className="grid h-6 w-6 place-items-center rounded-full bg-ink text-white"><ArrowUp className="h-3 w-3 -rotate-90" /></button>
              <button type="button" onClick={() => onChange(value.filter((_, k) => k !== i))} className="grid h-6 w-6 place-items-center rounded-full bg-red-600 text-white"><X className="h-3 w-3" /></button>
            </div>
          </div>
        ))}
        <label className="grid h-24 w-32 cursor-pointer place-items-center rounded-xl border-2 border-dashed border-border text-center text-xs font-semibold hover:bg-muted">
          {busy ? "Uploading…" : <span className="flex flex-col items-center gap-1"><ImagePlus className="h-5 w-5" />Add photos</span>}
          <input
            type="file"
            accept="image/*"
            multiple
            hidden
            disabled={busy}
            onChange={async (e) => {
              const files: File[] = Array.from((e.target as HTMLInputElement).files ?? []);
              if (!files.length) return;
              setBusy(true);
              try {
                const urls: string[] = [];
                for (const f of files) urls.push(await uploadMedia(f, folder));
                onChange([...value, ...urls]);
              } catch (err) {
                toast.error((err as Error).message);
              } finally {
                setBusy(false);
                e.target.value = "";
              }
            }}
          />
        </label>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">The first photo is the main one. Use the arrow to move a photo earlier.</p>
    </div>
  );
}

function SpecsEditor({ value, onChange }: { value: Spec[]; onChange: (v: Spec[]) => void }) {
  const set = (i: number, k: keyof Spec, v: string) => onChange(value.map((s, j) => (j === i ? { ...s, [k]: v } : s)));
  return (
    <div className="mt-2 space-y-2">
      {value.map((s, i) => (
        <div key={i} className="flex gap-2">
          <input value={s.label} onChange={(e) => set(i, "label", e.target.value)} placeholder="e.g. Engine" className="w-2/5 rounded-xl border border-border px-3 py-2 text-sm" />
          <input value={s.value} onChange={(e) => set(i, "value", e.target.value)} placeholder="e.g. 230cc" className="flex-1 rounded-xl border border-border px-3 py-2 text-sm" />
          <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className="rounded-xl border border-border px-3 text-red-600"><X className="h-4 w-4" /></button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, { label: "", value: "" }])} className="flex items-center gap-1 text-sm font-semibold">
        <Plus className="h-4 w-4" /> Add a line
      </button>
    </div>
  );
}

// ------------------------------------------------------------------ the editor form
function toInputDate(v: unknown, withTime: boolean) {
  if (!v) return "";
  const d = new Date(String(v));
  if (isNaN(+d)) return "";
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString();
  return withTime ? local.slice(0, 16) : local.slice(0, 10);
}

export function RowForm({
  fields,
  initial,
  onSave,
  onCancel,
}: {
  fields: FieldDef[];
  initial: Row;
  onSave: (row: Row) => Promise<void>;
  onCancel: () => void;
}) {
  const [row, setRow] = useState<Row>(initial);
  const [busy, setBusy] = useState(false);
  const set = (k: string, v: unknown) => setRow((r) => ({ ...r, [k]: v }));

  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        try {
          const out: Row = { ...row };
          for (const f of fields) {
            if (f.type === "select" && f.options.every((o) => /^\d+$/.test(o.value))) out[f.name] = Number(out[f.name]);
            if (f.type === "number") out[f.name] = out[f.name] === "" || out[f.name] == null ? null : Number(out[f.name]);
            if (f.type === "datetime" && out[f.name]) out[f.name] = new Date(String(out[f.name])).toISOString();
            if (f.type === "specs") out[f.name] = ((out[f.name] as Spec[]) ?? []).filter((s) => s.label.trim() || s.value.trim());
            if ((f.type === "text" || f.type === "url" || f.type === "textarea") && out[f.name] === "") out[f.name] = null;
          }
          await onSave(out);
        } catch (err) {
          toast.error((err as Error).message);
        } finally {
          setBusy(false);
        }
      }}
    >
      {fields.map((f) => {
        const v = row[f.name];
        switch (f.type) {
          case "textarea":
            return (
              <Field key={f.name} label={f.label} full>
                <TextArea rows={f.rows ?? 5} value={(v as string) ?? ""} onChange={(e) => set(f.name, e.target.value)} />
                {f.help && <span className="mt-1 block text-xs text-muted-foreground">{f.help}</span>}
              </Field>
            );
          case "select":
            return (
              <Field key={f.name} label={f.label}>
                <Select value={(v as string) ?? ""} onChange={(e) => set(f.name, e.target.value)}>
                  {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </Select>
              </Field>
            );
          case "checkbox":
            return (
              <label key={f.name} className="flex items-center gap-3 rounded-2xl border border-border p-4 text-sm font-semibold">
                <input type="checkbox" className="h-5 w-5 accent-lime" checked={Boolean(v)} onChange={(e) => set(f.name, e.target.checked)} />
                <span>{f.label}{f.help && <span className="block text-xs font-normal text-muted-foreground">{f.help}</span>}</span>
              </label>
            );
          case "image":
            return (
              <Field key={f.name} label={f.label} full>
                <ImageUpload value={(v as string) ?? ""} onChange={(u) => set(f.name, u || null)} folder={f.folder} />
              </Field>
            );
          case "images":
            return (
              <Field key={f.name} label={f.label} full>
                <ImagesUpload value={(v as string[]) ?? []} onChange={(u) => set(f.name, u)} folder={f.folder} />
              </Field>
            );
          case "specs":
            return (
              <Field key={f.name} label={f.label} full>
                <SpecsEditor value={(v as Spec[]) ?? []} onChange={(u) => set(f.name, u)} />
              </Field>
            );
          default:
            return (
              <Field key={f.name} label={f.label} full={f.full}>
                <Input
                  type={f.type === "datetime" ? "datetime-local" : f.type}
                  required={f.required}
                  value={f.type === "date" || f.type === "datetime" ? toInputDate(v, f.type === "datetime") : ((v as string | number) ?? "")}
                  onChange={(e) => set(f.name, e.target.value)}
                />
                {f.help && <span className="mt-1 block text-xs text-muted-foreground">{f.help}</span>}
              </Field>
            );
        }
      })}
      <div className="flex gap-3 sm:col-span-2">
        <SubmitButton busy={busy}>Save</SubmitButton>
        <button type="button" onClick={onCancel} className="rounded-full border border-border px-6 py-3 text-sm font-semibold">Cancel</button>
      </div>
    </form>
  );
}

// ------------------------------------------------------------------ a whole manager page
export function ContentManager<T extends Row>({
  title,
  table,
  fields,
  blank,
  order = "created_at",
  ascending = false,
  renderRow,
  sortable,
  intro,
}: {
  title: string;
  table: string;
  fields: FieldDef[];
  blank: Row;
  order?: string;
  ascending?: boolean;
  renderRow: (row: T) => ReactNode;
  sortable?: boolean;
  intro?: ReactNode;
}) {
  const { data = [], isLoading } = useAdminList<T>(table, order, ascending);
  const save = useSaveRow(table);
  const del = useDeleteRow(table);
  const [editing, setEditing] = useState<Row | null>(null);

  const reorder = async (i: number, d: number) => {
    const a = data[i];
    const b = data[i + d];
    if (!a || !b) return;
    const sa = Number(a.sort_order ?? i);
    const sb = Number(b.sort_order ?? i + d);
    await save({ id: a.id, sort_order: sb === sa ? sa + d : sb });
    await save({ id: b.id, sort_order: sa });
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-5xl">{title}</h1>
        {!editing && (
          <button type="button" onClick={() => setEditing({ ...blank })} className="flex items-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-ink">
            <Plus className="h-4 w-4" /> Add new
          </button>
        )}
      </div>
      {intro && <div className="mt-2 max-w-3xl text-sm text-muted-foreground">{intro}</div>}

      {editing ? (
        <div className="mt-6 rounded-3xl border border-border bg-card p-6">
          <h2 className="mb-5 font-display text-3xl">{editing.id ? "Edit" : "Add new"}</h2>
          <RowForm
            fields={fields}
            initial={editing}
            onCancel={() => setEditing(null)}
            onSave={async (row) => {
              const { created_at: _c, updated_at: _u, ...clean } = row as Row & { created_at?: unknown; updated_at?: unknown };
              await save(clean);
              toast.success("Saved — it's live on the website");
              setEditing(null);
            }}
          />
        </div>
      ) : isLoading ? (
        <Loading />
      ) : (
        <div className="mt-6 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card">
          {data.length === 0 && <p className="p-6 text-muted-foreground">Nothing here yet. Click “Add new”.</p>}
          {data.map((row, i) => (
            <div key={row.id} className="flex items-center gap-3 p-4">
              {sortable && (
                <div className="flex flex-col">
                  <button type="button" onClick={() => reorder(i, -1)} disabled={i === 0} className="p-1 disabled:opacity-20" aria-label="Move up"><ArrowUp className="h-4 w-4" /></button>
                  <button type="button" onClick={() => reorder(i, 1)} disabled={i === data.length - 1} className="p-1 disabled:opacity-20" aria-label="Move down"><ArrowDown className="h-4 w-4" /></button>
                </div>
              )}
              <div className="min-w-0 flex-1">{renderRow(row)}</div>
              <button type="button" onClick={() => setEditing(row)} className="grid h-10 w-10 place-items-center rounded-full border border-border" aria-label="Edit">
                <Pencil className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={async () => {
                  if (!window.confirm("Delete this for good?")) return;
                  try {
                    await del(row.id!);
                    toast.success("Deleted");
                  } catch (err) {
                    toast.error((err as Error).message);
                  }
                }}
                className="grid h-10 w-10 place-items-center rounded-full border border-border text-red-600"
                aria-label="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function Hidden({ on }: { on: boolean }) {
  return on ? null : <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase text-muted-foreground">hidden</span>;
}
