import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { Loading, PageHeader } from "@/components/common";
import { useFaqs } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: "FAQ — Imran Autos" }] }),
  component: FaqPage,
});

function FaqPage() {
  const { t, pick } = useLang();
  const { data: faqs = [], isLoading } = useFaqs();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <PageHeader eyebrow="Imran Autos" title={t("faq")} />
      <div className="mt-10 space-y-3">
        {isLoading ? (
          <Loading />
        ) : (
          faqs.map((f) => (
            <details key={f.id} className="group rounded-2xl border border-border bg-card p-5 open:shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {pick(f, "question")}
                <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 whitespace-pre-line text-muted-foreground">{pick(f, "answer")}</p>
            </details>
          ))
        )}
      </div>
      <Link to="/contact" className="mt-10 inline-flex rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink">
        {t("askUs")}
      </Link>
    </div>
  );
}
