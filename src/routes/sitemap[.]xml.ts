import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { fetchPublishedGuides } from "@/lib/guides";
import { fetchPublishedListings } from "@/lib/listings";
import { absoluteUrl, LOCALES, type Locale } from "@/lib/i18n";

const SECTION = {
  item: "marketplace",
  service: "services",
  stay: "accommodation",
  hall: "hall-rentals",
} as const;

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "daily" | "weekly" | "monthly";
  priority?: string;
  /** Languages the page exists in; every page has both unless said otherwise. */
  locales?: readonly Locale[];
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/services", changefreq: "monthly", priority: "0.9" },
          { path: "/accommodation", changefreq: "monthly", priority: "0.9" },
          { path: "/short-term-accommodation", changefreq: "monthly", priority: "0.9" },
          { path: "/long-term-accommodation", changefreq: "monthly", priority: "0.9" },
          { path: "/currency-exchange", changefreq: "monthly", priority: "0.8" },
          { path: "/hall-rentals", changefreq: "monthly", priority: "0.9" },
          { path: "/buying-selling", changefreq: "monthly", priority: "0.8" },
          { path: "/import-export", changefreq: "monthly", priority: "0.9" },
          { path: "/marketplace", changefreq: "daily", priority: "0.8" },
          { path: "/contact", changefreq: "monthly", priority: "0.8" },
          { path: "/privacy", changefreq: "monthly", priority: "0.3" },
          { path: "/terms", changefreq: "monthly", priority: "0.3" },
          { path: "/cookies", changefreq: "monthly", priority: "0.3" },
          { path: "/guides", changefreq: "weekly", priority: "0.8" },
        ];
        const services = await fetchPublishedListings("service");
        const listings = [
          ...(await fetchPublishedListings("item")),
          ...services,
          ...(await fetchPublishedListings("stay")),
          ...(await fetchPublishedListings("hall")),
        ];
        for (const l of listings) {
          entries.push({
            path: `/${SECTION[l.kind]}/${l.id}`,
            lastmod: l.created_at.slice(0, 10),
            changefreq: "weekly",
            priority: "0.6",
          });
        }
        for (const userId of new Set(services.map((l) => l.user_id))) {
          entries.push({ path: `/pros/${userId}`, changefreq: "weekly", priority: "0.6" });
        }
        // Each guide is one article in one language.
        for (const lang of LOCALES) {
          for (const g of await fetchPublishedGuides(lang)) {
            entries.push({
              path: `/guides/${g.slug}`,
              lastmod: g.updated_at.slice(0, 10),
              changefreq: "monthly",
              priority: "0.7",
              locales: [lang],
            });
          }
        }
        // One <url> per language, linked to its other-language versions.
        const urls = entries.flatMap((e) => {
          const locales = e.locales ?? LOCALES;
          return locales.map((locale) =>
            [
              `  <url>`,
              `    <loc>${absoluteUrl(e.path, locale)}</loc>`,
              ...(locales.length > 1
                ? locales.map(
                    (l) =>
                      `    <xhtml:link rel="alternate" hreflang="${l}" href="${absoluteUrl(e.path, l)}"/>`,
                  )
                : []),
              e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
              e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
              e.priority ? `    <priority>${e.priority}</priority>` : null,
              `  </url>`,
            ]
              .filter(Boolean)
              .join("\n"),
          );
        });
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
          ...urls,
          `</urlset>`,
        ].join("\n");
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
