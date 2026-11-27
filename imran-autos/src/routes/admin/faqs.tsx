import { createFileRoute } from "@tanstack/react-router";
import { ContentManager, Hidden } from "@/components/admin-kit";
import type { Faq } from "@/lib/types";

export const Route = createFileRoute("/admin/faqs")({ component: AdminFaqs });

function AdminFaqs() {
  return (
    <ContentManager<Faq>
      title="FAQ"
      table="faqs"
      order="sort_order"
      ascending
      sortable
      intro="These answers appear on the FAQ page and the chat helper uses them to answer customers. Add the questions people ask most on Messenger."
      blank={{ question_en: "", answer_en: "", is_published: true, sort_order: Date.now() % 1_000_000 }}
      fields={[
        { name: "question_en", label: "Question (English)", type: "text", required: true, full: true },
        { name: "question_bn", label: "Question (বাংলা)", type: "text", full: true },
        { name: "answer_en", label: "Answer (English)", type: "textarea" },
        { name: "answer_bn", label: "Answer (বাংলা)", type: "textarea" },
        { name: "is_published", label: "Visible on the website", type: "checkbox" },
      ]}
      renderRow={(f) => <div className="truncate font-semibold">{f.question_en}<Hidden on={f.is_published} /></div>}
    />
  );
}
