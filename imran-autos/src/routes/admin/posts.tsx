import { createFileRoute } from "@tanstack/react-router";
import { ContentManager, Hidden } from "@/components/admin-kit";
import type { Post } from "@/lib/types";

export const Route = createFileRoute("/admin/posts")({ component: AdminPosts });

function AdminPosts() {
  return (
    <ContentManager<Post>
      title="News & blog"
      table="posts"
      order="published_at"
      intro="Write news (new stock arrived, offers, events) or longer blog posts. In the text, leave an empty line between paragraphs. A line with only a YouTube/Facebook/TikTok link becomes a video player."
      blank={{ kind: "news", title_en: "", is_published: true, published_at: new Date().toISOString() }}
      fields={[
        { name: "kind", label: "Type", type: "select", options: [{ value: "news", label: "News" }, { value: "blog", label: "Blog" }] },
        { name: "published_at", label: "Date", type: "datetime" },
        { name: "title_en", label: "Title (English)", type: "text", required: true, full: true },
        { name: "title_bn", label: "Title (বাংলা)", type: "text", full: true },
        { name: "cover_image", label: "Cover photo", type: "image", folder: "posts" },
        { name: "body_en", label: "Text (English)", type: "textarea", rows: 10 },
        { name: "body_bn", label: "Text (বাংলা)", type: "textarea", rows: 10 },
        { name: "is_published", label: "Visible on the website", type: "checkbox" },
      ]}
      renderRow={(p) => (
        <div>
          <div className="truncate font-semibold">{p.title_en}<Hidden on={p.is_published} /></div>
          <div className="text-xs uppercase text-muted-foreground">{p.kind} · {new Date(p.published_at).toLocaleDateString()}</div>
        </div>
      )}
    />
  );
}
