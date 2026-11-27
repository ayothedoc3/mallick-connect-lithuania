import { useCallback, useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { AuthError } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { defineCopy, localizePath, useCopy, useLocale } from "@/lib/i18n";
import { useAuth } from "@/lib/auth";
import { SetupNotice } from "@/components/SetupNotice";
import type { ListingKind } from "@/lib/listings";

type Redirect = "/sell" | "/my-listings";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const Route = createFileRoute("/auth")({
  validateSearch: (
    s: Record<string, unknown>,
  ): { redirect?: Redirect; type?: ListingKind; review?: string } => ({
    redirect: s.redirect === "/sell" || s.redirect === "/my-listings" ? s.redirect : undefined,
    type: s.type === "service" ? "service" : s.type === "item" ? "item" : undefined,
    review: typeof s.review === "string" && UUID.test(s.review) ? s.review : undefined,
  }),
  head: ({ match }) => ({
    meta: [
      { title: `${COPY[match.context.i18n.locale].seoTitle} | Mallick Assist Service` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

const COPY = defineCopy({
  en: {
    seoTitle: "Sign in or create an account",
    signIn: "Sign in",
    createTitle: "Create your account",
    signInIntro: "Sign in to list items and manage your listings.",
    signUpIntro: "Create an account to sell items on our marketplace.",
    checkEmail: "Check your email",
    sentLink: "We sent a confirmation link to",
    openIt: "Open it, then come back and sign in.",
    name: "Full name",
    whatsapp: "WhatsApp number",
    email: "Email",
    password: "Password",
    min8: "At least 8 characters.",
    forgot: "Forgot your password?",
    wait: "Please wait…",
    create: "Create account",
    newHere: "New here?",
    haveAccount: "Already have an account?",
    createLink: "Create an account",
    failed: "Something went wrong. Please try again.",
    // Supabase auth error codes, for the messages people actually see.
    errors: {} as Record<string, string>,
  },
  lt: {
    seoTitle: "Prisijunkite arba susikurkite paskyrą",
    signIn: "Prisijungti",
    createTitle: "Susikurkite paskyrą",
    signInIntro: "Prisijunkite, kad galėtumėte įkelti ir tvarkyti savo skelbimus.",
    signUpIntro: "Susikurkite paskyrą, kad galėtumėte parduoti daiktus mūsų prekyvietėje.",
    checkEmail: "Patikrinkite el. paštą",
    sentLink: "Išsiuntėme patvirtinimo nuorodą adresu",
    openIt: "Atidarykite ją, tada grįžkite ir prisijunkite.",
    name: "Vardas ir pavardė",
    whatsapp: "WhatsApp numeris",
    email: "El. paštas",
    password: "Slaptažodis",
    min8: "Ne mažiau kaip 8 simboliai.",
    forgot: "Pamiršote slaptažodį?",
    wait: "Palaukite…",
    create: "Sukurti paskyrą",
    newHere: "Esate čia pirmą kartą?",
    haveAccount: "Jau turite paskyrą?",
    createLink: "Susikurti paskyrą",
    failed: "Kažkas nepavyko. Bandykite dar kartą.",
    errors: {
      invalid_credentials: "Neteisingas el. paštas arba slaptažodis.",
      user_already_exists: "Paskyra su šiuo el. pašto adresu jau yra. Prisijunkite.",
      weak_password: "Slaptažodis per silpnas. Naudokite bent 8 simbolius.",
      email_address_invalid: "Neteisingas el. pašto adresas.",
      over_request_rate_limit: "Per daug bandymų. Palaukite kelias minutes ir bandykite dar kartą.",
    },
  },
});

/** A Supabase auth error in the reader's language when we have a translation. */
function authErrorText(err: unknown, t: (typeof COPY)["en"]): string {
  if (err instanceof AuthError && err.code && t.errors[err.code]) return t.errors[err.code];
  return err instanceof Error ? err.message : t.failed;
}

const inputCls =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary-bright focus:ring-2 focus:ring-primary-bright/20";

function AuthPage() {
  const { redirect, type, review } = Route.useSearch();
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const t = useCopy(COPY);
  const locale = useLocale();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [busy, setBusy] = useState(false);
  const [checkEmail, setCheckEmail] = useState(false);
  const [form, setForm] = useState({ name: "", whatsapp: "", email: "", password: "" });

  const target: Redirect = redirect ?? "/my-listings";

  // After signing in, go back to the provider's review form if that's where they came from.
  const goNext = useCallback(() => {
    if (review) navigate({ to: "/pros/$id", params: { id: review }, hash: "review" });
    else navigate({ to: target, search: target === "/sell" ? { type } : {} });
  }, [navigate, review, target, type]);

  useEffect(() => {
    if (!loading && user) goNext();
  }, [loading, user, goNext]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({
          email: form.email.trim(),
          password: form.password,
        });
        if (error) throw error;
        goNext();
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: form.email.trim(),
          password: form.password,
          options: {
            data: { display_name: form.name.trim(), whatsapp: form.whatsapp.trim() },
            emailRedirectTo: `${window.location.origin}${localizePath(review ? `/pros/${review}` : target, locale)}${review ? "#review" : ""}`,
          },
        });
        if (error) throw error;
        if (data.session) {
          goNext();
        } else {
          setCheckEmail(true);
        }
      }
    } catch (err) {
      toast.error(authErrorText(err, t));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mx-auto max-w-md px-4 sm:px-6 py-16">
      <SetupNotice />
      <div className="rounded-3xl bg-card p-6 sm:p-8 shadow-card border border-border">
        <h1 className="font-display text-2xl font-extrabold text-primary">
          {mode === "signin" ? t.signIn : t.createTitle}
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {mode === "signin" ? t.signInIntro : t.signUpIntro}
        </p>

        {checkEmail ? (
          <div className="mt-6 rounded-2xl bg-secondary p-5 text-sm">
            <p className="font-semibold text-primary">{t.checkEmail}</p>
            <p className="mt-1 text-muted-foreground">
              {t.sentLink} <strong>{form.email}</strong>. {t.openIt}
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 grid gap-4">
            {mode === "signup" && (
              <>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-primary">{t.name}</span>
                  <input required minLength={2} maxLength={80} value={form.name} onChange={set("name")} className={inputCls} autoComplete="name" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-primary">{t.whatsapp}</span>
                  <input required maxLength={30} value={form.whatsapp} onChange={set("whatsapp")} className={inputCls} placeholder="+370…" autoComplete="tel" inputMode="tel" />
                </label>
              </>
            )}
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-primary">{t.email}</span>
              <input required type="email" value={form.email} onChange={set("email")} className={inputCls} autoComplete="email" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-primary">{t.password}</span>
              <input
                required
                type="password"
                minLength={8}
                value={form.password}
                onChange={set("password")}
                className={inputCls}
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
              />
              {mode === "signup" && <span className="mt-1 block text-xs text-muted-foreground">{t.min8}</span>}
              {mode === "signin" && (
                <Link to="/forgot-password" className="mt-1.5 inline-block text-xs font-semibold text-primary-bright hover:underline">
                  {t.forgot}
                </Link>
              )}
            </label>
            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground hover:bg-primary-bright transition shadow-soft disabled:opacity-60"
            >
              {busy ? t.wait : mode === "signin" ? t.signIn : t.create}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {mode === "signin" ? t.newHere : t.haveAccount}{" "}
          <button
            type="button"
            onClick={() => {
              setMode(mode === "signin" ? "signup" : "signin");
              setCheckEmail(false);
            }}
            className="font-semibold text-primary-bright hover:underline"
          >
            {mode === "signin" ? t.createLink : t.signIn}
          </button>
        </p>
      </div>
    </section>
  );
}
