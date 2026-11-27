import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Field, Input, PageHeader, RequireLogin, Select, SubmitButton, TextArea } from "@/components/common";
import { useAuth } from "@/lib/auth";
import { useProducts } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/booking")({
  validateSearch: (s: Record<string, unknown>) => ({ product: typeof s.product === "string" ? s.product : undefined }),
  head: () => ({ meta: [{ title: "Book a visit — Imran Autos" }] }),
  component: BookingPage,
});

function BookingPage() {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <PageHeader eyebrow="Imran Autos" title={t("bookVisit")} />
      <div className="mt-10">
        <RequireLogin>
          <BookingForm />
        </RequireLogin>
      </div>
    </div>
  );
}

function BookingForm() {
  const { product } = Route.useSearch();
  const { user, profile } = useAuth();
  const { t, pick } = useLang();
  const { data: products = [] } = useProducts();
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  if (done)
    return (
      <div className="rounded-3xl bg-lime p-10 text-center text-ink">
        <p className="font-display text-3xl">{t("bookingDone")}</p>
        <Link to="/account" className="mt-4 inline-block font-semibold underline">{t("myBookings")}</Link>
      </div>
    );

  return (
    <form
      className="grid gap-5 rounded-3xl border border-border bg-card p-6 sm:grid-cols-2 sm:p-8"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const productId = (f.get("product") as string) || null;
        const prod = products.find((p) => p.id === productId);
        setBusy(true);
        const { error } = await supabase.from("bookings").insert({
          user_id: user!.id,
          product_id: productId,
          product_name: prod?.name_en ?? null,
          name: f.get("name"),
          phone: f.get("phone"),
          email: user!.email,
          preferred_date: f.get("date") || null,
          preferred_time: f.get("time") || null,
          notes: f.get("notes") || null,
        });
        setBusy(false);
        if (error) return toast.error(error.message);
        setDone(true);
      }}
    >
      <Field label={t("vehicle")} full>
        <Select name="product" defaultValue={product ?? ""}>
          <option value="">{t("chooseVehicle")}</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>{pick(p, "name")} — {t(p.status)}</option>
          ))}
        </Select>
      </Field>
      <Field label={t("name")}>
        <Input name="name" required defaultValue={profile?.full_name ?? ""} />
      </Field>
      <Field label={t("phone")}>
        <Input name="phone" type="tel" required defaultValue={profile?.phone ?? ""} />
      </Field>
      <Field label={t("date")}>
        <Input name="date" type="date" min={new Date().toISOString().slice(0, 10)} />
      </Field>
      <Field label={t("time")}>
        <Input name="time" type="time" />
      </Field>
      <Field label={t("notes")} full>
        <TextArea name="notes" />
      </Field>
      <div className="sm:col-span-2">
        <SubmitButton busy={busy}>{busy ? t("sending") : t("bookVisit")}</SubmitButton>
      </div>
    </form>
  );
}
