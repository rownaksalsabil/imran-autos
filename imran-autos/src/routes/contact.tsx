import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Field, Input, MapEmbed, MessengerIcon, PageHeader, SocialLinks, SubmitButton, TextArea, WhatsAppIcon } from "@/components/common";
import { useAuth } from "@/lib/auth";
import { telLink, useSettings, whatsappLink } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — Imran Autos" }] }),
  component: ContactPage,
});

function ContactPage() {
  const s = useSettings();
  const { t, pick } = useLang();
  const { user, profile } = useAuth();
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const row = "flex items-start gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-lime/40 [&>svg]:text-lime";

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageHeader eyebrow="Imran Autos" title={t("contact")} />

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="space-y-3">
          <a href={s.map_link} target="_blank" rel="noreferrer" className={row}>
            <MapPin className="mt-0.5 h-5 w-5" />
            <div><div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{t("address")}</div>{pick(s, "address")}</div>
          </a>
          <a href={telLink(s.phone)} className={row}>
            <Phone className="mt-0.5 h-5 w-5" />
            <div><div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{t("phone")}</div>{s.phone}</div>
          </a>
          {s.whatsapp && (
            <a href={whatsappLink(s.whatsapp)} target="_blank" rel="noreferrer" className={row}>
              <WhatsAppIcon className="mt-0.5 h-5 w-5" />
              <div><div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">WhatsApp</div>+{s.whatsapp}</div>
            </a>
          )}
          {s.messenger && (
            <a href={s.messenger} target="_blank" rel="noreferrer" className={row}>
              <MessengerIcon className="mt-0.5 h-5 w-5" />
              <div><div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Messenger</div>{t("askUs")}</div>
            </a>
          )}
          {s.email && (
            <a href={`mailto:${s.email}`} className={row}>
              <Mail className="mt-0.5 h-5 w-5" />
              <div><div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{t("email")}</div>{s.email}</div>
            </a>
          )}
          {pick(s, "hours") && (
            <div className={row}>
              <div><div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{t("hours")}</div><p className="whitespace-pre-line">{pick(s, "hours")}</p></div>
            </div>
          )}
          <div className="pt-2">
            <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{t("followUs")}</div>
            <SocialLinks s={s} />
          </div>
        </div>
        <MapEmbed query={s.map_query} className="min-h-[420px] grayscale-[0.4] invert-[0.88] hue-rotate-180" />
      </div>

      <div className="mt-12 max-w-3xl">
        <h2 className="font-display text-4xl">{t("message")}</h2>
        {sent ? (
          <div className="mt-4 rounded-3xl bg-lime p-8 text-center font-display text-2xl text-ink">{t("sent")}</div>
        ) : (
          <form
            className="mt-4 grid gap-5 rounded-3xl border border-border bg-card p-6 sm:grid-cols-2 sm:p-8"
            onSubmit={async (e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              setBusy(true);
              const { error } = await supabase.from("messages").insert({
                user_id: user?.id ?? null,
                name: f.get("name"),
                phone: f.get("phone") || null,
                email: f.get("email") || null,
                message: f.get("message"),
              });
              setBusy(false);
              if (error) return toast.error(error.message);
              setSent(true);
            }}
          >
            <Field label={t("name")}><Input name="name" required defaultValue={profile?.full_name ?? ""} /></Field>
            <Field label={t("phone")}><Input name="phone" type="tel" required defaultValue={profile?.phone ?? ""} /></Field>
            <Field label={t("email")} full><Input name="email" type="email" defaultValue={user?.email ?? ""} /></Field>
            <Field label={t("message")} full><TextArea name="message" required rows={5} /></Field>
            <div className="sm:col-span-2"><SubmitButton busy={busy}>{busy ? t("sending") : t("send")}</SubmitButton></div>
          </form>
        )}
      </div>
    </div>
  );
}
