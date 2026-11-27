import { createFileRoute } from "@tanstack/react-router";
import { ContentManager, Hidden } from "@/components/admin-kit";
import { videoEmbed } from "@/components/common";
import type { Video } from "@/lib/types";

export const Route = createFileRoute("/admin/videos")({ component: AdminVideos });

function AdminVideos() {
  return (
    <ContentManager<Video>
      title="Videos / vlog"
      table="videos"
      intro="Upload the video to YouTube, Facebook, TikTok or Instagram as usual. Then open it, copy the link (Share → Copy link), and paste it here. Newest shows first."
      blank={{ url: "", is_published: true }}
      fields={[
        { name: "url", label: "Video link", type: "url", required: true, full: true, help: "e.g. https://www.youtube.com/watch?v=…  or  https://www.tiktok.com/@imranautos.atvquadbikebd/video/…" },
        { name: "title_en", label: "Title (English)", type: "text" },
        { name: "title_bn", label: "Title (বাংলা)", type: "text" },
        { name: "is_published", label: "Visible on the website", type: "checkbox" },
      ]}
      renderRow={(v) => {
        const ok = videoEmbed(v.url);
        return (
          <div>
            <div className="truncate font-semibold">{v.title_en || v.url}<Hidden on={v.is_published} /></div>
            <div className="truncate text-xs text-muted-foreground">
              {ok ? v.url : <span className="text-red-600">This link can't be played on the site — it will show as a plain link. Check you copied the video's own link.</span>}
            </div>
          </div>
        );
      }}
    />
  );
}
