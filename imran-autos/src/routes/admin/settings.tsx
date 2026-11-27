import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { ImageUpload } from "@/components/admin-kit";
import { Field, Input, MapEmbed, SubmitButton, TextArea } from "@/components/common";
import { useSaveSettings, useSettings } from "@/lib/data";
import type { Settings } from "@/lib/types";

export const Route = createFileRoute("/admin/settings")({ component: AdminSettings });

type K = keyof Settings;

function AdminSettings() {
  const current = useSettings();
  const saveSettings = useSaveSettings();
  const [s, setS] = useState<Settings>(current);
  const [busy, setBusy] = useState(false);
  useEffect(() => setS(current), [JSON.stringify(current)]); // eslint-disable-line react-hooks/exhaustive-deps

  const text = (k: K, label: string, help?: string) => (
    <Field label={label}>
      <Input value={s[k]} onChange={(e) => setS({ ...s, [k]: e.target.value })} />
      {help && <span className="mt-1 block text-xs text-muted-foreground">{help}</span>}
    </Field>
  );
  const area = (k: K, label: string, rows = 3) => (
    <Field label={label} full>
      <TextArea rows={rows} value={s[k]} onChange={(e) => setS({ ...s, [k]: e.target.value })} />
    </Field>
  );
  const card = (title: string, children: ReactNode) => (
    <section className="rounded-3xl border border-border bg-card p-6">
      <h2 className="mb-5 font-display text-3xl">{title}</h2>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );

  return (
    <form
      className="space-y-6"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        try {
          await saveSettings(s);
          toast.success("Saved — the website is updated");
        } catch (err) {
          toast.error((err as Error).message);
        } finally {
          setBusy(false);
        }
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-5xl">Shop info & links</h1>
        <SubmitButton busy={busy}>Save all</SubmitButton>
      </div>

      {card("Brand", <>
        {text("business_name", "Shop name")}
        {text("owner_name", "Owner / proprietor name (shown on the business card)")}
        <Field label="Logo" full><ImageUpload value={s.logo_url} onChange={(u) => setS({ ...s, logo_url: u })} folder="brand" /></Field>
        <Field label="Big photo on the home page (optional — otherwise the first featured product's photo)" full>
          <ImageUpload value={s.hero_image_url} onChange={(u) => setS({ ...s, hero_image_url: u })} folder="brand" />
        </Field>
        {area("tagline_en", "Short line under the name (English)", 2)}
        {area("tagline_bn", "Short line under the name (বাংলা)", 2)}
        {area("about_en", "About page text (English)", 6)}
        {area("about_bn", "About page text (বাংলা)", 6)}
        {area("announcement_en", "Banner at the top of every page (English) — leave empty for none", 2)}
        {area("announcement_bn", "Banner at the top (বাংলা)", 2)}
      </>)}

      {card("Contact", <>
        {text("phone", "Phone (shown on the site)")}
        {text("whatsapp", "WhatsApp number", "Country code, digits only, e.g. 8801998541824")}
        {text("email", "Email")}
        {text("messenger", "Messenger link", "e.g. https://m.me/hotdim")}
        {area("address_en", "Address (English)", 2)}
        {area("address_bn", "Address (বাংলা)", 2)}
        {area("hours_en", "Opening hours (English) — leave empty to hide", 3)}
        {area("hours_bn", "Opening hours (বাংলা)", 3)}
      </>)}

      {card("Google Map", <>
        {text("map_query", "Map position", "Latitude,longitude from Google Maps (right-click the pin → copy the numbers), or the shop name + area")}
        {text("map_link", "“Open in Google Maps” link", "Google Maps → your shop → Share → Copy link")}
        {text("google_reviews", "Google reviews link")}
        <div className="h-64 sm:col-span-2"><MapEmbed query={s.map_query} /></div>
      </>)}

      {card("Social media", <>
        {text("facebook", "Facebook page (also used for the live feed)")}
        {text("facebook_2", "Second Facebook page (optional)")}
        {text("instagram", "Instagram")}
        {text("tiktok", "TikTok")}
        {text("youtube", "YouTube channel")}
      </>)}

      <SubmitButton busy={busy}>Save all</SubmitButton>
    </form>
  );
}
