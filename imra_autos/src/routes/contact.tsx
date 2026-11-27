import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Imran's Autos" },
      { name: "description", content: "Get in touch with Imran's Autos. Visit our Dhaka showroom or send us a message." },
      { property: "og:title", content: "Contact — Imran's Autos" },
      { property: "og:description", content: "Visit our showroom or send us a message." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80),
  email: z.string().trim().email("Enter a valid email").max(160),
  message: z.string().trim().min(10, "Tell us a bit more").max(1000),
});

function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof z.infer<typeof schema>, string>>>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: typeof errors = {};
      parsed.error.issues.forEach((i) => { errs[i.path[0] as keyof typeof errors] = i.message; });
      setErrors(errs);
      toast.error("Please fix the errors below");
      return;
    }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    toast.success("Message sent! We'll be in touch shortly.");
    form.reset();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <header className="max-w-2xl">
        <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Say hello</div>
        <h1 className="mt-2 font-display text-6xl sm:text-7xl leading-none">Come by,<br />call, or write.</h1>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          {[
            { icon: MapPin, label: "Showroom", value: "House 12, Road 4, Gulshan\nDhaka 1212" },
            { icon: Phone, label: "Phone", value: "+880 1XXX-XXXXXX" },
            { icon: Mail, label: "Email", value: "hello@imranautos.com" },
          ].map((c) => (
            <div key={c.label} className="flex gap-4 rounded-3xl border border-border bg-card p-6">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lime text-ink">
                <c.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{c.label}</div>
                <div className="mt-1 whitespace-pre-line font-medium">{c.value}</div>
              </div>
            </div>
          ))}
          <div className="rounded-3xl bg-ink p-6 text-cream">
            <div className="font-display text-2xl text-lime">Hours</div>
            <div className="mt-2 text-sm text-cream/80">Saturday – Thursday · 10am – 8pm</div>
            <div className="text-sm text-cream/60">Friday · Closed</div>
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-border bg-card p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" name="name" error={errors.name} />
            <Field label="Email" name="email" type="email" error={errors.email} />
          </div>
          <div className="mt-5">
            <label htmlFor="message" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              className={`mt-2 w-full rounded-2xl border bg-background p-4 text-sm outline-none transition-all focus:ring-2 focus:ring-ink/10 ${
                errors.message ? "border-destructive" : "border-border focus:border-ink"
              }`}
              placeholder="Tell us what you're looking for…"
            />
            {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-lime transition-transform hover:scale-105 disabled:opacity-70 disabled:hover:scale-100"
          >
            {loading ? (
              <>
                <span className="h-3 w-3 rounded-full border-2 border-lime/40 border-t-lime animate-spin" />
                Sending…
              </>
            ) : "Send message"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({
  label, name, type = "text", error,
}: { label: string; name: string; type?: string; error?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className={`mt-2 w-full rounded-2xl border bg-background px-4 py-3 text-sm outline-none transition-all focus:ring-2 focus:ring-ink/10 ${
          error ? "border-destructive" : "border-border focus:border-ink"
        }`}
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
