import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { formatPrice, telLink, useFaqs, useProducts, useSettings, whatsappLink } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import type { Faq, Product, Settings } from "@/lib/types";
import { MessengerIcon, WhatsAppIcon } from "./common";

/**
 * A simple helper bot. It does not use AI: it matches the question against
 * the FAQ entries and product names the owner keeps in the admin panel,
 * and otherwise points people to call / WhatsApp / Messenger.
 */

type Msg = { from: "bot" | "me"; text: string; productId?: string };

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
const words = (s: string) => norm(s).split(" ").filter((w) => w.length > 2);

const KEYWORDS = {
  address: ["address", "location", "where", "showroom", "map", "ঠিকানা", "কোথায়", "শোরুম", "লোকেশন"],
  phone: ["phone", "call", "number", "contact", "whatsapp", "ফোন", "নম্বর", "যোগাযোগ", "কল"],
  hours: ["open", "hours", "time", "close", "খোলা", "সময়", "বন্ধ"],
  stock: ["stock", "available", "availability", "স্টক", "আছে"],
};

function hit(q: string, list: string[]) {
  const n = norm(q);
  return list.some((k) => n.includes(k));
}

function answer(
  q: string,
  faqs: Faq[],
  products: Product[],
  s: Settings,
  lang: "en" | "bn",
  pick: (r: object, f: string) => string,
  t: (k: "in_stock" | "out_of_stock" | "new_arrival" | "coming_soon" | "callForPrice" | "chatNoAnswer") => string,
): Msg {
  const bn = lang === "bn";
  const qn = norm(q);
  const qw = words(q);

  // 1. a product by name
  const prod = products
    .map((p) => {
      const names = [p.name_en, p.name_bn ?? "", p.category].map(norm);
      const score = qw.filter((w) => names.some((n) => n.includes(w))).length;
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)[0];
  if (prod && prod.score >= 1 && !hit(q, KEYWORDS.address)) {
    const p = prod.p;
    const price = formatPrice(p.price) ?? t("callForPrice");
    return {
      from: "bot",
      text: `${pick(p, "name")} — ${t(p.status)} · ${price}`,
      productId: p.id,
    };
  }

  // 2. general stock question → list what's in stock
  if (hit(q, KEYWORDS.stock)) {
    const inStock = products.filter((p) => p.status === "in_stock").map((p) => pick(p, "name"));
    if (inStock.length)
      return { from: "bot", text: (bn ? "এখন স্টকে আছে: " : "In stock now: ") + inStock.join(", ") };
  }

  // 3. FAQ match (best word overlap)
  const faq = faqs
    .map((f) => {
      const text = norm(`${f.question_en} ${f.question_bn ?? ""}`);
      const score = qw.filter((w) => text.includes(w)).length;
      return { f, score };
    })
    .sort((a, b) => b.score - a.score)[0];
  if (faq && faq.score >= 2) return { from: "bot", text: pick(faq.f, "answer") };

  // 4. contact basics
  if (hit(q, KEYWORDS.address)) return { from: "bot", text: pick(s, "address") };
  if (hit(q, KEYWORDS.phone)) return { from: "bot", text: `${bn ? "ফোন" : "Phone"}: ${s.phone}` };
  if (hit(q, KEYWORDS.hours) && pick(s, "hours")) return { from: "bot", text: pick(s, "hours") };

  if (faq && faq.score >= 1 && qn.length > 0) return { from: "bot", text: pick(faq.f, "answer") };
  return { from: "bot", text: t("chatNoAnswer") };
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const { t, lang, pick } = useLang();
  const s = useSettings();
  const { data: faqs = [] } = useFaqs();
  const { data: products = [] } = useProducts();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, open]);

  const ask = (q: string) => {
    if (!q.trim()) return;
    setMsgs((m) => [...m, { from: "me", text: q }, answer(q, faqs, products, s, lang, pick, t)]);
    setInput("");
  };

  const quick = faqs.slice(0, 3);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 right-5 z-[60] grid h-14 w-14 place-items-center rounded-full bg-lime text-ink shadow-xl transition-transform hover:scale-105"
        aria-label={t("askUs")}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
      {open && (
        <div className="fixed bottom-24 right-4 z-[60] flex h-[min(560px,75vh)] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-2xl">
          <div className="bg-ink px-5 py-4 text-cream">
            <div className="font-display text-2xl tracking-wide text-gold">{s.business_name}</div>
            <div className="text-xs text-cream/70">{t("chatHello")}</div>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {msgs.length === 0 && (
              <div className="space-y-2">
                {quick.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => ask(pick(f, "question"))}
                    className="block w-full rounded-2xl border border-border px-3 py-2 text-left hover:bg-muted"
                  >
                    {pick(f, "question")}
                  </button>
                ))}
              </div>
            )}
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3 py-2 ${
                    m.from === "me" ? "bg-lime text-ink" : "bg-muted text-foreground"
                  }`}
                >
                  {m.text}
                  {m.productId && (
                    <Link
                      to="/products/$id"
                      params={{ id: m.productId }}
                      onClick={() => setOpen(false)}
                      className="mt-1 block font-semibold underline"
                    >
                      {t("details")} →
                    </Link>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="flex gap-2 border-t border-border px-3 py-2">
            <a href={telLink(s.phone)} className="flex flex-1 items-center justify-center gap-1 rounded-full bg-muted py-2 text-xs font-semibold">
              <Phone className="h-3.5 w-3.5" /> {t("callNow")}
            </a>
            {s.whatsapp && (
              <a href={whatsappLink(s.whatsapp)} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-1 rounded-full bg-muted py-2 text-xs font-semibold">
                <WhatsAppIcon className="h-3.5 w-3.5" /> {t("whatsapp")}
              </a>
            )}
            {s.messenger && (
              <a href={s.messenger} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-1 rounded-full bg-muted py-2 text-xs font-semibold">
                <MessengerIcon className="h-3.5 w-3.5" /> {t("messenger")}
              </a>
            )}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex gap-2 border-t border-border p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("typeQuestion")}
              className="flex-1 rounded-full border border-border bg-background px-4 py-2 text-sm outline-none focus:border-lime"
            />
            <button type="submit" className="grid h-10 w-10 place-items-center rounded-full bg-lime text-ink" aria-label={t("send")}>
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
