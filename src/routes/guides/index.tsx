import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { fetchPublishedGuides, guideCoverUrl, readingMinutes, type Guide } from "@/lib/guides";
import { defineCopy, localizePath, pageHead, useCopy } from "@/lib/i18n";

const COPY = defineCopy({
  en: {
    seoTitle: "Guides for newcomers in Vilnius | Mallick Assist Service",
    seoDescription:
      "Practical guides for Nigerians, Cameroonians and other internationals settling in Vilnius: housing, money transfers, shipping, events and more.",
    eyebrow: "Guides",
    title: "Guides for life in Vilnius",
    subtitle:
      "Straight answers for newcomers: finding a flat, sending money home, shipping, events and more. Written by the Mallick team.",
    empty: "The first guides are on their way.",
    minRead: "min read",
    read: "Read",
    inEnglish: "In English",
  },
  lt: {
    seoTitle: "Patarimai naujakuriams Vilniuje | Mallick Assist Service",
    seoDescription:
      "Praktiniai patarimai nigeriečiams, kamerūniečiams ir kitiems užsieniečiams, įsikuriantiems Vilniuje: būstas, pinigų siuntimas, prekių gabenimas, renginiai ir dar daugiau.",
    eyebrow: "Patarimai",
    title: "Patarimai gyvenimui Vilniuje",
    subtitle:
      "Aiškūs atsakymai naujakuriams: kaip rasti butą, išsiųsti pinigų namo, gabenti prekes, surengti šventę ir dar daugiau. Parengė Mallick komanda.",
    empty: "Pirmieji patarimai lietuvių kalba jau rengiami.",
    minRead: "min. skaitymo",
    read: "Skaityti",
    inEnglish: "Anglų kalba",
  },
});

export const Route = createFileRoute("/guides/")({
  // Lithuanian readers also see the English guides, in their own section, until each is translated.
  loader: async ({ context }) => {
    const locale = context.i18n.locale;
    return {
      guides: await fetchPublishedGuides(locale),
      english: locale === "en" ? [] : await fetchPublishedGuides("en"),
    };
  },
  head: ({ match }) => {
    const locale = match.context.i18n.locale;
    const t = COPY[locale];
    return pageHead({ locale, path: "/guides", title: t.seoTitle, description: t.seoDescription });
  },
  component: GuidesPage,
});

function GuidesPage() {
  const { guides, english } = Route.useLoaderData();
  const t = useCopy(COPY);
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        {guides.length === 0 ? (
          <p className="rounded-3xl bg-secondary/70 p-10 text-center text-muted-foreground">
            {t.empty}
          </p>
        ) : (
          <GuideGrid guides={guides} />
        )}
        {english.length > 0 && (
          <div className="mt-14">
            <h2 className="font-display text-2xl font-extrabold text-primary">{t.inEnglish}</h2>
            <div className="mt-6">
              <GuideGrid guides={english} />
            </div>
          </div>
        )}
      </section>
    </>
  );
}

function GuideGrid({ guides }: { guides: Guide[] }) {
  const t = useCopy(COPY);
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {guides.map((g) => (
        <a
          key={g.id}
          href={localizePath(`/guides/${g.slug}`, g.lang)}
          lang={g.lang}
          className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition hover:-translate-y-0.5 hover:border-primary"
        >
          {g.cover_path ? (
            <img
              src={guideCoverUrl(g.cover_path)}
              alt=""
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
          ) : (
            <div className="bg-hero aspect-[16/9] w-full" />
          )}
          <div className="flex flex-1 flex-col p-5">
            <h2 className="font-display text-lg font-extrabold leading-snug text-primary">
              {g.title}
            </h2>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">{g.summary}</p>
            <p className="mt-4 flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <Clock className="size-4" /> {readingMinutes(g.body)} {t.minRead}
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-primary-bright">
                {t.read} <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
              </span>
            </p>
          </div>
        </a>
      ))}
    </div>
  );
}
