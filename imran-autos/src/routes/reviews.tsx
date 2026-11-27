import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Field, FacebookIcon, Input, Loading, PageHeader, RequireLogin, Select, Stars, SubmitButton, TextArea } from "@/components/common";
import { useAuth } from "@/lib/auth";
import { useReviews, useSettings } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/reviews")({
  head: () => ({ meta: [{ title: "Reviews — Imran Autos" }] }),
  component: ReviewsPage,
});

function ReviewsPage() {
  const s = useSettings();
  const { t, lang } = useLang();
  const { data: reviews = [], isLoading } = useReviews();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageHeader eyebrow="Imran Autos" title={t("reviews")}>
        {lang === "bn" ? "Google ও Facebook-এও আমাদের রিভিউ দেখুন:" : "See our reviews on Google and Facebook too:"}
        <div className="mt-3 flex flex-wrap gap-2">
          <a href={s.google_reviews} target="_blank" rel="noreferrer" className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground">Google</a>
          <a href={s.facebook} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground">
            <FacebookIcon className="h-4 w-4" /> Facebook
          </a>
        </div>
      </PageHeader>

      <div className="mt-10">
        {isLoading ? (
          <Loading />
        ) : reviews.length === 0 ? (
          <p className="text-muted-foreground">{t("none")}</p>
        ) : (
          <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
            {reviews.map((r) => (
              <figure key={r.id} className="mb-5 break-inside-avoid rounded-3xl border border-border bg-card p-6">
                <Stars n={r.rating} />
                <blockquote className="mt-3 whitespace-pre-line">{r.body}</blockquote>
                <figcaption className="mt-4 text-sm font-semibold">
                  {r.name}
                  {r.product_name && <span className="font-normal text-muted-foreground"> · {r.product_name}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      <div className="mt-14 max-w-2xl">
        <h2 className="mb-4 font-display text-4xl">{t("writeReview")}</h2>
        <RequireLogin>
          <ReviewForm />
        </RequireLogin>
      </div>
    </div>
  );
}

function ReviewForm() {
  const { user, profile } = useAuth();
  const { t } = useLang();
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  if (done) return <div className="rounded-3xl bg-lime p-8 text-center font-display text-2xl text-ink">{t("reviewPending")}</div>;
  return (
    <form
      className="grid gap-5 rounded-3xl border border-border bg-card p-6 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setBusy(true);
        const { error } = await supabase.from("reviews").insert({
          user_id: user!.id,
          name: f.get("name"),
          rating: Number(f.get("rating")),
          body: f.get("body"),
          product_name: f.get("product") || null,
          source: "website",
          is_published: false,
        });
        setBusy(false);
        if (error) return toast.error(error.message);
        setDone(true);
      }}
    >
      <Field label={t("name")}><Input name="name" required defaultValue={profile?.full_name ?? ""} /></Field>
      <Field label="★">
        <Select name="rating" defaultValue="5">
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)}</option>)}
        </Select>
      </Field>
      <Field label={t("vehicle")} full><Input name="product" /></Field>
      <Field label={t("message")} full><TextArea name="body" required /></Field>
      <div className="sm:col-span-2"><SubmitButton busy={busy}>{t("send")}</SubmitButton></div>
    </form>
  );
}
