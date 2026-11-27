import { useRouter, useRouterState } from "@tanstack/react-router";
import { enGB, lt as ltDates, type Locale as DateLocale } from "date-fns/locale";

/**
 * Site languages. English lives at the root (/services), Lithuanian under /lt (/lt/services).
 * The router strips /lt from incoming URLs and adds it back to links (see router.tsx), so
 * routes and <Link to="..."> stay language-free.
 */
export const LOCALES = ["en", "lt"] as const;
export type Locale = (typeof LOCALES)[number];

export const SITE = "https://mallickassistservice.com";

/** Per-router language state, set from the URL on every navigation. */
export interface I18nState {
  locale: Locale;
}

/** Paths that exist in one language only: the admin panel, API and machine files. */
const UNLOCALIZED = /^\/(precious|api|sitemap\.xml|robots\.txt)(\/|$)/;

export function isLocalized(path: string): boolean {
  return !UNLOCALIZED.test(path);
}

/** "/lt/services" → { locale: "lt", path: "/services" }; "/services" → English. */
export function splitLocale(pathname: string): { locale: Locale | null; path: string } {
  if (pathname === "/lt" || pathname.startsWith("/lt/")) {
    return { locale: "lt", path: pathname.slice(3) || "/" };
  }
  return { locale: isLocalized(pathname) ? "en" : null, path: pathname };
}

/** "/services" in Lithuanian → "/lt/services". Unlocalized paths are returned unchanged. */
export function localizePath(path: string, locale: Locale): string {
  if (locale === "en" || !isLocalized(path)) return path;
  return path === "/" ? "/lt" : `/lt${path}`;
}

export function absoluteUrl(path: string, locale: Locale): string {
  return `${SITE}${localizePath(path, locale)}`;
}

/** The current language. Re-renders on navigation. */
export function useLocale(): Locale {
  const router = useRouter();
  return useRouterState({ select: () => router.options.context.i18n.locale });
}

/** Copy for one component in every language. TypeScript requires the Lithuanian to match the English. */
export function defineCopy<T>(copy: { en: T; lt: NoInfer<T> }): Record<Locale, T> {
  return copy;
}

export function useCopy<T>(copy: Record<Locale, T>): T {
  return copy[useLocale()];
}

const DATE_LOCALES: Record<Locale, DateLocale> = { en: enGB, lt: ltDates };

export function dateLocale(locale: Locale): DateLocale {
  return DATE_LOCALES[locale];
}

/** BCP 47 tag for Intl and toLocaleDateString. */
export const INTL_LOCALE: Record<Locale, string> = { en: "en-GB", lt: "lt-LT" };

export function useFormatDate() {
  const locale = useLocale();
  return (iso: string) =>
    new Date(iso).toLocaleDateString(INTL_LOCALE[locale], {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
}

/**
 * Title, description, canonical address and language alternates for a page, so Google
 * indexes the English and Lithuanian versions separately and links them together.
 */
export function pageHead({
  locale,
  path,
  title,
  description,
  image,
  type = "website",
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
}) {
  const url = absoluteUrl(path, locale);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: type },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:locale", content: locale === "lt" ? "lt_LT" : "en_GB" },
      ...(image ? [{ property: "og:image", content: image }] : []),
    ],
    links: [
      { rel: "canonical", href: url },
      ...LOCALES.map((l) => ({ rel: "alternate", hrefLang: l, href: absoluteUrl(path, l) })),
      { rel: "alternate", hrefLang: "x-default", href: absoluteUrl(path, "en") },
    ],
  };
}

/** Head for a page that exists in one language only (a Lithuanian page with no English twin, or the reverse). */
export function singleLanguageHead(args: Parameters<typeof pageHead>[0]) {
  const head = pageHead(args);
  return { ...head, links: head.links.filter((l) => l.rel === "canonical") };
}
