import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Compass, User, LogOut } from "lucide-react";
import { useState } from "react";
import { WhatsAppButton } from "./WhatsAppButton";
import { useAuth } from "@/lib/auth";
import { isLocalized, localizePath, useCopy, useLocale, type Locale } from "@/lib/i18n";
import { COMMON } from "@/i18n/common";
import { cn } from "@/lib/utils";

// The logo links home, so there's no separate Home item.
const NAV = [
  { to: "/services", key: "services" },
  { to: "/accommodation", key: "accommodation" },
  { to: "/hall-rentals", key: "halls" },
  { to: "/import-export", key: "importExport" },
  { to: "/marketplace", key: "marketplace" },
  { to: "/guides", key: "guides" },
  { to: "/contact", key: "contact" },
] as const;

/** EN | LT. A full page load, so the whole page switches language at once. */
function LanguageSwitch({ className }: { className?: string }) {
  const locale = useLocale();
  const t = useCopy(COMMON).header;
  const { pathname, searchStr } = useRouterState({ select: (s) => s.location });
  if (!isLocalized(pathname)) return null;
  return (
    <div role="group" aria-label={t.language} className={cn("flex rounded-full border border-border p-0.5 text-xs font-bold", className)}>
      {(["en", "lt"] as const satisfies readonly Locale[]).map((l) => (
        <a
          key={l}
          href={`${localizePath(pathname, l)}${searchStr}`}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          className={cn(
            "rounded-full px-2.5 py-1.5 uppercase",
            l === locale ? "bg-primary text-primary-foreground" : "text-primary hover:bg-secondary",
          )}
        >
          {l}
        </a>
      ))}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();
  const c = useCopy(COMMON);
  const t = c.header;
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-accent">
            <Compass className="size-5" strokeWidth={2.5} />
          </span>
          <span className="flex flex-col leading-tight min-w-0">
            <span className="font-display text-base font-extrabold text-primary truncate">Mallick</span>
            <span className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">Assist Service</span>
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium text-foreground/80 transition hover:bg-secondary hover:text-primary xl:px-3"
              activeProps={{ className: "bg-secondary text-primary" }}
            >
              {c.nav[n.key]}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 whitespace-nowrap xl:flex">
          {user ? (
            <>
              <Link
                to="/my-listings"
                aria-label={t.myListings}
                title={t.myListings}
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-2 text-sm font-semibold text-primary hover:bg-secondary"
              >
                <User className="size-4" />
                <span className="hidden 2xl:inline">{t.myListings}</span>
              </Link>
              <Link to="/sell" className="rounded-full bg-accent px-3.5 py-2 text-sm font-bold text-accent-foreground hover:brightness-105">
                {t.sell}
              </Link>
              <button
                onClick={signOut}
                aria-label={t.signOut}
                title={t.signOut}
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-2 text-sm font-semibold text-primary hover:bg-secondary"
              >
                <LogOut className="size-4" />
                <span className="hidden 2xl:inline">{t.signOut}</span>
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-sm font-semibold text-primary hover:bg-secondary"
            >
              <User className="size-4" /> {t.signIn}
            </Link>
          )}
          <LanguageSwitch />
          <WhatsAppButton size="sm" label={c.whatsapp.short} />
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <LanguageSwitch />
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-lg border border-border text-primary"
            aria-label={t.menu}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden border-t border-border bg-background">
          <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-secondary"
                activeProps={{ className: "bg-secondary text-primary" }}
              >
                {c.nav[n.key]}
              </Link>
            ))}
            {user ? (
              <>
                <Link to="/sell" onClick={() => setOpen(false)} className="px-3 py-2.5 rounded-lg text-sm font-semibold bg-accent text-accent-foreground">
                  {t.sellAnItem}
                </Link>
                <Link to="/my-listings" onClick={() => setOpen(false)} className="px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-secondary">
                  {t.myListings}
                </Link>
                <button
                  onClick={() => { setOpen(false); signOut(); }}
                  className="px-3 py-2.5 rounded-lg text-left text-sm font-medium hover:bg-secondary"
                >
                  {t.signOut}
                </button>
              </>
            ) : (
              <Link to="/auth" onClick={() => setOpen(false)} className="px-3 py-2.5 rounded-lg text-sm font-semibold hover:bg-secondary">
                {t.signInOrCreate}
              </Link>
            )}
            <WhatsAppButton className="mt-2 w-full" />
          </div>
        </div>
      )}
    </header>
  );
}
