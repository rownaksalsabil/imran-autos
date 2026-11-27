import { createFileRoute } from "@tanstack/react-router";
import { Loading, PageHeader, SocialLinks, VideoEmbed } from "@/components/common";
import { useSettings, useVideos } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/videos")({
  head: () => ({ meta: [{ title: "Videos & vlogs — Imran Autos" }] }),
  component: VideosPage,
});

function VideosPage() {
  const s = useSettings();
  const { t, pick, lang } = useLang();
  const { data: videos = [], isLoading } = useVideos();
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageHeader eyebrow="Vlog" title={t("videos")}>
        {lang === "bn" ? "আরও ভিডিও আমাদের YouTube, TikTok, Facebook ও Instagram-এ।" : "More on our YouTube, TikTok, Facebook and Instagram."}
        <SocialLinks s={s} className="mt-3 text-foreground" />
      </PageHeader>
      <div className="mt-10">
        {isLoading ? (
          <Loading />
        ) : videos.length === 0 ? (
          <p className="text-muted-foreground">{t("none")}</p>
        ) : (
          <div className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((v) => (
              <div key={v.id}>
                <VideoEmbed url={v.url} title={pick(v, "title")} />
                {pick(v, "title") && <div className="mt-2 font-semibold">{pick(v, "title")}</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
