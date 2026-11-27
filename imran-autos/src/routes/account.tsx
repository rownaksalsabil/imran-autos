import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Field, Input, Loading, PageHeader, RequireLogin, SubmitButton } from "@/components/common";
import { useAuth } from "@/lib/auth";
import { useMine } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/account")({
  validateSearch: (s: Record<string, unknown>) => ({ reset: s.reset ? "1" : undefined }),
  head: () => ({ meta: [{ title: "My account — Imran Autos" }] }),
  component: AccountPage,
});

function AccountPage() {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <PageHeader title={t("myAccount")} />
      <div className="mt-10">
        <RequireLogin>
          <AccountBody />
        </RequireLogin>
      </div>
    </div>
  );
}

function StatusPill({ s }: { s: string }) {
  const color =
    s === "new" ? "bg-amber-200 text-ink" : s === "cancelled" || s === "closed" ? "bg-muted text-muted-foreground" : "bg-lime text-ink";
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase ${color}`}>{s}</span>;
}

function Item({ title, sub, status, reply }: { title: string; sub: string; status: string; reply: string | null }) {
  const { t } = useLang();
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-semibold">{title}</div>
          <div className="text-xs text-muted-foreground">{sub}</div>
        </div>
        <StatusPill s={status} />
      </div>
      <div className="mt-3 rounded-xl bg-muted p-3 text-sm">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{t("reply")}</div>
        <p className="mt-1 whitespace-pre-line">{reply || t("noReplyYet")}</p>
      </div>
    </div>
  );
}

function AccountBody() {
  const { user, profile, signOut, refreshProfile, isAdmin } = useAuth();
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const { reset } = Route.useSearch();
  const { data, isLoading } = useMine(user?.id);
  const [busy, setBusy] = useState(false);
  const d = (s: string) => new Date(s).toLocaleString(lang === "bn" ? "bn-BD" : "en-GB", { dateStyle: "medium", timeStyle: "short" });

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-ink p-6 text-cream">
        <div>
          <div className="font-display text-3xl text-lime">{profile?.full_name || user?.email}</div>
          <div className="text-sm text-cream/70">{user?.email} {profile?.phone ? `· ${profile.phone}` : ""}</div>
        </div>
        <div className="flex gap-2">
          {isAdmin && (
            <button type="button" onClick={() => navigate({ to: "/admin" })} className="rounded-full bg-lime px-5 py-2 text-sm font-semibold text-ink">
              {t("admin")}
            </button>
          )}
          <button
            type="button"
            onClick={async () => { await signOut(); navigate({ to: "/" }); }}
            className="rounded-full border border-cream/30 px-5 py-2 text-sm font-semibold"
          >
            {t("logout")}
          </button>
        </div>
      </div>

      {reset && (
        <form
          className="space-y-4 rounded-3xl border border-amber-400 bg-amber-50 p-6"
          onSubmit={async (e) => {
            e.preventDefault();
            const pw = String(new FormData(e.currentTarget).get("password"));
            setBusy(true);
            const { error } = await supabase.auth.updateUser({ password: pw });
            setBusy(false);
            if (error) return toast.error(error.message);
            toast.success("Password updated");
            navigate({ to: "/account", search: { reset: undefined } });
          }}
        >
          <Field label={lang === "bn" ? "নতুন পাসওয়ার্ড" : "New password"}><Input name="password" type="password" minLength={6} required /></Field>
          <SubmitButton busy={busy}>{t("send")}</SubmitButton>
        </form>
      )}

      <form
        className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
        onSubmit={async (e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const { error } = await supabase
            .from("profiles")
            .update({ full_name: f.get("name"), phone: f.get("phone") })
            .eq("id", user!.id);
          if (error) return toast.error(error.message);
          await refreshProfile();
          toast.success("Saved");
        }}
      >
        <Field label={t("name")}><Input name="name" defaultValue={profile?.full_name ?? ""} /></Field>
        <Field label={t("phone")}><Input name="phone" defaultValue={profile?.phone ?? ""} /></Field>
        <SubmitButton>{lang === "bn" ? "সেভ" : "Save"}</SubmitButton>
      </form>

      {isLoading ? (
        <Loading />
      ) : (
        <>
          <section>
            <h2 className="mb-4 font-display text-3xl">{t("myOrders")}</h2>
            <div className="space-y-3">
              {data?.orders.length ? data.orders.map((o) => (
                <Item key={o.id} title={`${o.product_name ?? "—"} × ${o.quantity}`} sub={d(o.created_at)} status={o.status} reply={o.admin_reply} />
              )) : <p className="text-muted-foreground">{t("none")}</p>}
            </div>
          </section>
          <section>
            <h2 className="mb-4 font-display text-3xl">{t("myBookings")}</h2>
            <div className="space-y-3">
              {data?.bookings.length ? data.bookings.map((b) => (
                <Item key={b.id} title={b.product_name ?? t("bookVisit")} sub={`${b.preferred_date ?? ""} ${b.preferred_time ?? ""} · ${d(b.created_at)}`} status={b.status} reply={b.admin_reply} />
              )) : <p className="text-muted-foreground">{t("none")}</p>}
            </div>
          </section>
          <section>
            <h2 className="mb-4 font-display text-3xl">{t("myMessages")}</h2>
            <div className="space-y-3">
              {data?.messages.length ? data.messages.map((m) => (
                <Item key={m.id} title={m.message.slice(0, 80)} sub={d(m.created_at)} status={m.status} reply={m.admin_reply} />
              )) : <p className="text-muted-foreground">{t("none")}</p>}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
