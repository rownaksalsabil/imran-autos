import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Loading, VideoEmbed, videoEmbed } from "@/components/common";
import { usePost } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/blog/$id")({ component: PostPage });

/** Body text: blank line = new paragraph; a line that is only a video link becomes a player. */
function Body({ text }: { text: string }) {
  return (
    <div className="space-y-5 text-lg leading-relaxed">
      {text.split(/\n\s*\n/).map((para, i) => {
        const line = para.trim();
        if (/^https?:\/\/\S+$/.test(line) && videoEmbed(line)) return <VideoEmbed key={i} url={line} />;
        if (/^https?:\/\/\S+\.(jpe?g|png|webp|gif)$/i.test(line)) return <img key={i} src={line} alt="" className="rounded-2xl" />;
        return <p key={i} className="whitespace-pre-line">{para}</p>;
      })}
    </div>
  );
}

function PostPage() {
  const { id } = Route.useParams();
  const { data: post, isLoading } = usePost(id);
  const { t, pick } = useLang();
  if (isLoading) return <Loading />;
  if (!post) return <div className="py-24 text-center text-muted-foreground">{t("nothing")}</div>;
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link to="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> {t("news")}
      </Link>
      <div className="mt-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {post.kind} · {new Date(post.published_at).toLocaleDateString()}
      </div>
      <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">{pick(post, "title")}</h1>
      {post.cover_image && <img src={post.cover_image} alt="" className="mt-8 w-full rounded-3xl" />}
      <div className="mt-8"><Body text={pick(post, "body")} /></div>
    </article>
  );
}
