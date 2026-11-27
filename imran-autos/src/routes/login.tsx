import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Field, Input, SetupNotice, SubmitButton } from "@/components/common";
import { useAuth } from "@/lib/auth";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/login")({
  validateSearch: (s: Record<string, unknown>) => ({ next: typeof s.next === "string" ? s.next : undefined }),
  head: () => ({ meta: [{ title: "Log in — Imran Autos" }] }),
  component: LoginPage,
});

function LoginPage() {
  const { next } = Route.useSearch();
  const navigate = useNavigate();
  const { user, isAdmin, signIn, signUp, resetPassword } = useAuth();
  const { t, lang } = useLang();
  const [mode, setMode] = useState<"in" | "up" | "forgot">("in");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!user) return;
    const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : undefined;
    navigate({ to: safeNext ?? (isAdmin ? "/admin" : "/account") });
  }, [user, isAdmin, next, navigate]);

  const bn = lang === "bn";
  const tab = (m: typeof mode) =>
    `flex-1 rounded-full py-2 text-sm font-semibold ${mode === m ? "bg-lime text-ink" : "text-muted-foreground"}`;

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <SetupNotice />
      <div className="flex rounded-full border border-border p-1">
        <button type="button" className={tab("in")} onClick={() => setMode("in")}>{t("login")}</button>
        <button type="button" className={tab("up")} onClick={() => setMode("up")}>{t("signup")}</button>
      </div>

      {notice ? (
        <div className="mt-8 rounded-3xl bg-lime p-6 text-center text-ink">{notice}</div>
      ) : (
        <form
          className="mt-8 space-y-5 rounded-3xl border border-border bg-card p-6"
          onSubmit={async (e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const email = String(f.get("email")).trim();
            const password = String(f.get("password") ?? "");
            setBusy(true);
            try {
              if (mode === "in") await signIn(email, password);
              else if (mode === "up") {
                const { needsConfirm } = await signUp(email, password, String(f.get("name")), String(f.get("phone")));
                if (needsConfirm)
                  setNotice(bn ? "আপনার ইমেইলে একটি লিংক পাঠানো হয়েছে। অ্যাকাউন্ট চালু করতে লিংকে ক্লিক করুন।" : "We sent a link to your email. Click it to activate your account, then log in.");
              } else {
                await resetPassword(email);
                setNotice(bn ? "পাসওয়ার্ড রিসেট লিংক ইমেইলে পাঠানো হয়েছে।" : "A password reset link was sent to your email.");
              }
            } catch (err) {
              toast.error((err as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          {mode === "up" && (
            <>
              <Field label={t("name")}><Input name="name" required autoComplete="name" /></Field>
              <Field label={t("phone")}><Input name="phone" type="tel" required autoComplete="tel" /></Field>
            </>
          )}
          <Field label={t("email")}><Input name="email" type="email" required autoComplete="email" /></Field>
          {mode !== "forgot" && (
            <Field label={t("password")}>
              <Input name="password" type="password" required minLength={6} autoComplete={mode === "up" ? "new-password" : "current-password"} />
            </Field>
          )}
          <SubmitButton busy={busy}>
            {mode === "in" ? t("login") : mode === "up" ? t("signup") : bn ? "রিসেট লিংক পাঠান" : "Send reset link"}
          </SubmitButton>
          {mode === "in" && (
            <button type="button" onClick={() => setMode("forgot")} className="block text-sm text-muted-foreground underline">
              {bn ? "পাসওয়ার্ড ভুলে গেছেন?" : "Forgot password?"}
            </button>
          )}
        </form>
      )}
    </div>
  );
}
