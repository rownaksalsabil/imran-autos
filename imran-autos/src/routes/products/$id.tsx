import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CalendarCheck, Phone, ShoppingBag, Truck } from "lucide-react";
import { useState } from "react";
import { Loading, Price, ProductImage, StatusBadge, VideoEmbed, WhatsAppIcon } from "@/components/common";
import { telLink, useProduct, useSettings, whatsappLink } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/products/$id")({ component: ProductPage });

function ProductPage() {
  const { id } = Route.useParams();
  const { data: p, isLoading } = useProduct(id);
  const s = useSettings();
  const { t, pick } = useLang();
  const [img, setImg] = useState(0);

  if (isLoading) return <Loading />;
  if (!p)
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <p className="text-muted-foreground">{t("nothing")}</p>
        <Link to="/products" className="mt-4 inline-block font-semibold underline">{t("products")}</Link>
      </div>
    );

  const name = pick(p, "name");
  const canOrder = p.status === "in_stock" || p.status === "new_arrival";
  const description = pick(p, "description");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Link to="/products" className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> {t("products")}
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl bg-linear-to-br from-muted to-ink/10">
            {p.images[img] ? (
              <img src={p.images[img]} alt={name} className="h-full w-full object-cover" />
            ) : (
              <ProductImage p={p} />
            )}
          </div>
          {p.images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {p.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setImg(i)}
                  className={`h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 ${i === img ? "border-lime" : "border-transparent"}`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <StatusBadge status={p.status} />
          <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{p.category}</div>
          <h1 className="mt-1 font-display text-5xl leading-none sm:text-6xl">{name}</h1>
          <Price p={p} className="mt-4 block font-display text-4xl" />
          {pick(p, "short") && <p className="mt-4 text-lg text-muted-foreground">{pick(p, "short")}</p>}

          <div className="mt-8 flex flex-wrap gap-3">
            {canOrder && (
              <Link
                to="/order"
                search={{ product: p.id }}
                className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-105"
              >
                <ShoppingBag className="h-4 w-4" /> {t("orderNow")}
              </Link>
            )}
            <Link
              to="/booking"
              search={{ product: p.id }}
              className="inline-flex items-center gap-2 rounded-full border border-lime/60 text-lime px-6 py-3.5 text-sm font-semibold"
            >
              <CalendarCheck className="h-4 w-4" /> {t("bookVisit")}
            </Link>
            <a href={telLink(s.phone)} className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold">
              <Phone className="h-4 w-4" /> {t("callNow")}
            </a>
            {s.whatsapp && (
              <a
                href={whatsappLink(s.whatsapp, `Hi, I'm interested in ${p.name_en}`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            )}
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Truck className="h-4 w-4" /> {t("delivery")}
          </p>

          {p.specs.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-3xl">{t("specs")}</h2>
              <dl className="mt-3 divide-y divide-border rounded-2xl border border-border">
                {p.specs.map((sp, i) => (
                  <div key={i} className="grid grid-cols-2 gap-4 px-4 py-3 text-sm">
                    <dt className="text-muted-foreground">{sp.label}</dt>
                    <dd className="font-semibold">{sp.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {description && <div className="prose mt-12 max-w-3xl whitespace-pre-line text-base leading-relaxed">{description}</div>}
      {p.video_url && (
        <div className="mt-12 max-w-3xl">
          <VideoEmbed url={p.video_url} title={name} />
        </div>
      )}
    </div>
  );
}
