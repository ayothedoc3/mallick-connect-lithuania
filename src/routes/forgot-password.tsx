import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { defineCopy, localizePath, useCopy, useLocale } from "@/lib/i18n";

export const Route = createFileRoute("/forgot-password")({
  head: ({ match }) => ({
    meta: [
      { title: `${COPY[match.context.i18n.locale].title} | Mallick Assist Service` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ForgotPasswordPage,
});

const inputCls =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary-bright focus:ring-2 focus:ring-primary-bright/20";

const COPY = defineCopy({
  en: {
    title: "Reset your password",
    checkEmail: "Check your email",
    sentBefore: "If",
    sentAfter: "has an account, we've sent a link to choose a new password. It expires in 1 hour.",
    intro: "Enter the email you signed up with and we'll send you a reset link.",
    email: "Email",
    sending: "Sending…",
    send: "Send reset link",
    back: "Back to sign in",
  },
  lt: {
    title: "Atkurkite slaptažodį",
    checkEmail: "Patikrinkite el. paštą",
    sentBefore: "Jei adresu",
    sentAfter: "yra paskyra, išsiuntėme nuorodą naujam slaptažodžiui pasirinkti. Ji galioja 1 valandą.",
    intro: "Įveskite el. paštą, kuriuo registravotės, ir atsiųsime slaptažodžio atkūrimo nuorodą.",
    email: "El. paštas",
    sending: "Siunčiama…",
    send: "Siųsti atkūrimo nuorodą",
    back: "Grįžti į prisijungimą",
  },
});

function ForgotPasswordPage() {
  const t = useCopy(COPY);
  const locale = useLocale();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}${localizePath("/reset-password", locale)}`,
    });
    setBusy(false);
    if (error) toast.error(error.message);
    else setSent(true);
  }

  return (
    <section className="mx-auto max-w-md px-4 sm:px-6 py-16">
      <div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
        <h1 className="font-display text-2xl font-extrabold text-primary">{t.title}</h1>
        {sent ? (
          <div className="mt-6 rounded-2xl bg-secondary p-5 text-sm">
            <p className="font-semibold text-primary">{t.checkEmail}</p>
            <p className="mt-1 text-muted-foreground">
              {t.sentBefore} <strong>{email}</strong> {t.sentAfter}
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 grid gap-4">
            <p className="text-sm text-muted-foreground">{t.intro}</p>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-primary">{t.email}</span>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputCls}
                autoComplete="email"
              />
            </label>
            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-soft transition hover:bg-primary-bright disabled:opacity-60"
            >
              {busy ? t.sending : t.send}
            </button>
          </form>
        )}
        <p className="mt-6 text-center text-sm text-muted-foreground">
          <Link to="/auth" className="font-semibold text-primary-bright hover:underline">
            {t.back}
          </Link>
        </p>
      </div>
    </section>
  );
}
