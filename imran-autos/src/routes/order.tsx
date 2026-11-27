import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Field, Input, PageHeader, RequireLogin, Select, SubmitButton, TextArea } from "@/components/common";
import { useAuth } from "@/lib/auth";
import { formatPrice, useProducts } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/order")({
  validateSearch: (s: Record<string, unknown>) => ({ product: typeof s.product === "string" ? s.product : undefined }),
  head: () => ({ meta: [{ title: "Order — Imran Autos" }] }),
  component: OrderPage,
});

function OrderPage() {
  const { t, lang } = useLang();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <PageHeader eyebrow="Imran Autos" title={t("order")}>
        {lang === "bn"
          ? "এটি একটি অর্ডার অনুরোধ। অনলাইনে কোনো টাকা নেওয়া হয় না — আমরা ফোন করে দাম, পেমেন্ট ও ডেলিভারি নিশ্চিত করব।"
          : "This is an order request. No payment is taken online — we will call you to confirm the price, payment and delivery."}
      </PageHeader>
      <div className="mt-10">
        <RequireLogin>
          <OrderForm />
        </RequireLogin>
      </div>
    </div>
  );
}

function OrderForm() {
  const { product } = Route.useSearch();
  const { user, profile } = useAuth();
  const { t, pick } = useLang();
  const { data: products = [] } = useProducts();
  const orderable = products.filter((p) => p.status === "in_stock" || p.status === "new_arrival");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  if (done)
    return (
      <div className="rounded-3xl bg-lime p-10 text-center text-ink">
        <p className="font-display text-3xl">{t("orderDone")}</p>
        <Link to="/account" className="mt-4 inline-block font-semibold underline">{t("myOrders")}</Link>
      </div>
    );

  return (
    <form
      className="grid gap-5 rounded-3xl border border-border bg-card p-6 sm:grid-cols-2 sm:p-8"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const productId = f.get("product") as string;
        const prod = products.find((p) => p.id === productId);
        setBusy(true);
        const { error } = await supabase.from("orders").insert({
          user_id: user!.id,
          product_id: productId,
          product_name: prod?.name_en ?? null,
          quantity: Number(f.get("quantity") || 1),
          name: f.get("name"),
          phone: f.get("phone"),
          email: user!.email,
          address: f.get("address"),
          notes: f.get("notes") || null,
        });
        setBusy(false);
        if (error) return toast.error(error.message);
        setDone(true);
      }}
    >
      <Field label={t("vehicle")} full>
        <Select name="product" required defaultValue={product ?? ""}>
          <option value="" disabled>{t("chooseVehicle")}</option>
          {orderable.map((p) => (
            <option key={p.id} value={p.id}>
              {pick(p, "name")} — {formatPrice(p.price) ?? t("callForPrice")}
            </option>
          ))}
        </Select>
      </Field>
      <Field label={t("name")}>
        <Input name="name" required defaultValue={profile?.full_name ?? ""} />
      </Field>
      <Field label={t("phone")}>
        <Input name="phone" type="tel" required defaultValue={profile?.phone ?? ""} />
      </Field>
      <Field label={t("quantity")}>
        <Input name="quantity" type="number" min={1} max={20} defaultValue={1} required />
      </Field>
      <div />
      <Field label={t("deliveryAddress")} full>
        <TextArea name="address" rows={2} required />
      </Field>
      <Field label={t("notes")} full>
        <TextArea name="notes" rows={3} />
      </Field>
      <div className="sm:col-span-2">
        <SubmitButton busy={busy}>{busy ? t("sending") : t("orderNow")}</SubmitButton>
      </div>
    </form>
  );
}
