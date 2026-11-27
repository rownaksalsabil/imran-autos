import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { products } from "@/lib/products";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Book a ride — Imran's Autos" },
      { name: "description", content: "Reserve a test ride at Imran's Autos. Pick your model, date and time." },
      { property: "og:title", content: "Book a ride — Imran's Autos" },
      { property: "og:description", content: "Reserve a 30-minute test ride, no deposit needed." },
    ],
  }),
  component: BookingPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80),
  email: z.string().trim().email("Enter a valid email").max(160),
  phone: z.string().trim().min(6, "Enter a phone number").max(30),
  product: z.string().min(1, "Choose a ride"),
  date: z.string().min(1, "Pick a date"),
  time: z.string().min(1, "Pick a time"),
  notes: z.string().max(500).optional(),
});

function BookingPage() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<null | { name: string; ref: string }>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const today = new Date().toISOString().split("T")[0];

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      toast.error("Please fix the errors below");
      return;
    }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    const ref = "IA-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    setDone({ name: parsed.data.name, ref });
    toast.success("Booking confirmed!");
    form.reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (done) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 sm:px-6">
        <div className="rounded-3xl border border-border bg-card p-10 text-center fade-up">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-lime text-ink">
            <Check className="h-8 w-8" strokeWidth={3} />
          </div>
          <h1 className="mt-6 font-display text-5xl">You're booked, {done.name.split(" ")[0]}!</h1>
          <p className="mt-3 text-muted-foreground">
            We'll email you a confirmation shortly. Reference:{" "}
            <span className="rounded bg-ink px-2 py-0.5 font-mono text-xs text-lime">{done.ref}</span>
          </p>
          <button
            onClick={() => setDone(null)}
            className="mt-8 inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-lime hover:scale-105 transition-transform"
          >
            Book another ride
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <header className="max-w-2xl">
        <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Test ride</div>
        <h1 className="mt-2 font-display text-6xl sm:text-7xl leading-none">Reserve your<br />30-minute ride.</h1>
        <p className="mt-4 text-muted-foreground">
          Free, no deposit. Pick a model, choose a slot, and we'll have it prepped when you arrive.
        </p>
      </header>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-border bg-card p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" name="name" error={errors.name} />
            <Field label="Phone" name="phone" type="tel" error={errors.phone} />
            <Field label="Email" name="email" type="email" error={errors.email} full />
            <Select label="Choose a ride" name="product" error={errors.product}>
              <option value="">Select a model…</option>
              {products.map((p) => (
                <option key={p.id} value={p.name}>{p.name}</option>
              ))}
            </Select>
            <div className="grid grid-cols-2 gap-4 sm:col-span-1">
              <Field label="Date" name="date" type="date" error={errors.date} min={today} />
              <Select label="Time" name="time" error={errors.time}>
                <option value="">Time…</option>
                {["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </Select>
            </div>
          </div>
          <div className="mt-5">
            <label htmlFor="notes" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Notes (optional)
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={4}
              className="mt-2 w-full rounded-2xl border border-border bg-background p-4 text-sm outline-none transition-all focus:border-ink focus:ring-2 focus:ring-ink/10"
              placeholder="Anything we should know?"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-lime transition-transform hover:scale-105 disabled:opacity-70 disabled:hover:scale-100"
          >
            {loading ? (
              <>
                <span className="h-3 w-3 rounded-full border-2 border-lime/40 border-t-lime animate-spin" />
                Reserving…
              </>
            ) : (
              <>
                <CalendarCheck className="h-4 w-4" />
                Confirm booking
              </>
            )}
          </button>
        </form>

        <aside className="rounded-3xl bg-ink p-8 text-cream lg:sticky lg:top-28 lg:self-start">
          <div className="text-xs font-semibold uppercase tracking-widest text-lime">What to expect</div>
          <ul className="mt-4 space-y-4">
            {[
              "30-minute guided test ride",
              "Full safety gear provided",
              "No deposit, no pressure",
              "Same-day financing quote",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime text-ink">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl border border-cream/10 p-4 text-xs text-cream/70">
            Need to reach us fast? Call <span className="text-lime font-semibold">+880 1XXX-XXXXXX</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({
  label, name, type = "text", error, full, min,
}: { label: string; name: string; type?: string; error?: string; full?: boolean; min?: string }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        min={min}
        className={`mt-2 w-full rounded-2xl border bg-background px-4 py-3 text-sm outline-none transition-all focus:ring-2 focus:ring-ink/10 ${
          error ? "border-destructive" : "border-border focus:border-ink"
        }`}
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function Select({
  label, name, error, children,
}: { label: string; name: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <select
        id={name}
        name={name}
        className={`mt-2 w-full rounded-2xl border bg-background px-4 py-3 text-sm outline-none transition-all focus:ring-2 focus:ring-ink/10 ${
          error ? "border-destructive" : "border-border focus:border-ink"
        }`}
      >
        {children}
      </select>
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
