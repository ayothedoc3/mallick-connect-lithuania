import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth";
import { defineCopy, useCopy } from "@/lib/i18n";

export const Route = createFileRoute("/reset-password")({
  head: ({ match }) => ({
    meta: [
      { title: `${COPY[match.context.i18n.locale].title} | Mallick Assist Service` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPasswordPage,
});

const inputCls =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary-bright focus:ring-2 focus:ring-primary-bright/20";

// The emailed link signs the person in, then lands here to set a new password.
const COPY = defineCopy({
  en: {
    title: "Choose a new password",
    changed: "Password changed.",
    checking: "Checking your link…",
    expired: "This reset link has expired or was already used.",
    sendNew: "Send a new link",
    for: "For",
    newPassword: "New password",
    min8: "At least 8 characters.",
    saving: "Saving…",
    save: "Save new password",
  },
  lt: {
    title: "Pasirinkite naują slaptažodį",
    changed: "Slaptažodis pakeistas.",
    checking: "Tikriname nuorodą…",
    expired: "Ši atkūrimo nuoroda nebegalioja arba jau buvo panaudota.",
    sendNew: "Siųsti naują nuorodą",
    for: "Paskyra",
    newPassword: "Naujas slaptažodis",
    min8: "Ne mažiau kaip 8 simboliai.",
    saving: "Išsaugoma…",
    save: "Išsaugoti naują slaptažodį",
  },
});

function ResetPasswordPage() {
  const t = useCopy(COPY);
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(t.changed);
    navigate({ to: "/my-listings" });
  }

  return (
    <section className="mx-auto max-w-md px-4 sm:px-6 py-16">
      <div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
        <h1 className="font-display text-2xl font-extrabold text-primary">{t.title}</h1>
        {loading ? (
          <p className="mt-6 text-sm text-muted-foreground">{t.checking}</p>
        ) : !user ? (
          <div className="mt-6 text-sm">
            <p className="text-muted-foreground">{t.expired}</p>
            <Link
              to="/forgot-password"
              className="mt-4 inline-block font-semibold text-primary-bright hover:underline"
            >
              {t.sendNew}
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 grid gap-4">
            <p className="text-sm text-muted-foreground">{t.for}: {user.email}</p>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-primary">{t.newPassword}</span>
              <input
                required
                type="password"
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputCls}
                autoComplete="new-password"
              />
              <span className="mt-1 block text-xs text-muted-foreground">
                {t.min8}
              </span>
            </label>
            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-soft transition hover:bg-primary-bright disabled:opacity-60"
            >
              {busy ? t.saving : t.save}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
