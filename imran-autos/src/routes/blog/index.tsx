import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Loading, PageHeader } from "@/components/common";
import { usePosts } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/blog/")({
  head: () => ({ meta: [{ title: "News & blog — Imran Autos" }] }),
  component: BlogPage,
});

function BlogPage() {
  const { t, pick } = useLang();
  const [kind, setKind] = useState<"news" | "blog" | undefined>();
  const { data: posts = [], isLoading } = usePosts(kind);
  const chip = (a: boolean) => `rounded-full px-4 py-2 text-sm font-semibold ${a ? "bg-lime text-ink" : "border border-border bg-card"}`;
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageHeader eyebrow="Imran Autos" title={t("news")} />
      <div className="mt-8 flex gap-2">
        <button type="button" className={chip(!kind)} onClick={() => setKind(undefined)}>{t("all")}</button>
        <button type="button" className={chip(kind === "news")} onClick={() => setKind("news")}>News</button>
        <button type="button" className={chip(kind === "blog")} onClick={() => setKind("blog")}>Blog</button>
      </div>
      <div className="mt-10">
        {isLoading ? (
          <Loading />
        ) : posts.length === 0 ? (
          <p className="text-muted-foreground">{t("none")}</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <Link key={p.id} to="/blog/$id" params={{ id: p.id }} className="group overflow-hidden rounded-3xl border border-border bg-card">
                {p.cover_image && <img src={p.cover_image} alt="" loading="lazy" className="aspect-video w-full object-cover" />}
                <div className="p-5">
                  <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {p.kind} · {new Date(p.published_at).toLocaleDateString()}
                  </div>
                  <h2 className="mt-1 font-display text-2xl group-hover:underline">{pick(p, "title")}</h2>
                  <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{pick(p, "body")}</p>
                  <span className="mt-3 inline-block text-sm font-semibold">{t("readMore")} →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
