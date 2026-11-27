import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CalendarCheck, Clock, MessageCircle } from "lucide-react";
import { format, parseISO } from "date-fns";
import { GuideBody } from "@/components/GuideBody";
import { fetchGuide, GUIDE_CTAS, guideCoverUrl, readingMinutes } from "@/lib/guides";
import { useWaLink } from "@/lib/settings";
import {
  absoluteUrl,
  dateLocale,
  defineCopy,
  SITE,
  singleLanguageHead,
  useCopy,
  useLocale,
} from "@/lib/i18n";

const COPY = defineCopy({
  en: {
    notFoundTitle: "Guide not found",
    allGuides: "All guides",
    minRead: "min read",
    lastChecked: "Last checked",
    disclaimer:
      "Rules and prices change. We check our guides regularly, but always confirm with the official source linked above before you rely on it.",
    helpTitle: "Want help with this?",
    helpText:
      "Mallick has helped people settle in Vilnius for years. Tell us what you need and we'll sort it out with you.",
    ask: "Ask us on WhatsApp",
  },
  lt: {
    notFoundTitle: "Patarimas nerastas",
    allGuides: "Visi patarimai",
    minRead: "min. skaitymo",
    lastChecked: "Paskutinį kartą tikrinta",
    disclaimer:
      "Taisyklės ir kainos keičiasi. Patarimus reguliariai tikriname, bet prieš remdamiesi jais visada pasitikrinkite aukščiau nurodytame oficialiame šaltinyje.",
    helpTitle: "Reikia pagalbos?",
    helpText:
      "Mallick jau daug metų padeda žmonėms įsikurti Vilniuje. Pasakykite, ko jums reikia, ir sutvarkysime kartu.",
    ask: "Klauskite mūsų per WhatsApp",
  },
});

export const Route = createFileRoute("/guides/$slug")({
  loader: async ({ params, context }) => {
    const guide = await fetchGuide(context.i18n.locale, params.slug);
    if (!guide || guide.status !== "published") throw notFound();
    return guide;
  },
  head: ({ loaderData: g, match }) => {
    const locale = match.context.i18n.locale;
    if (!g) return { meta: [{ title: `${COPY[locale].notFoundTitle} | Mallick Assist Service` }] };
    const image = g.cover_path ? guideCoverUrl(g.cover_path) : `${SITE}/og-image.png`;
    // Each language version is its own article; translations get their own address.
    const head = singleLanguageHead({
      locale,
      path: `/guides/${g.slug}`,
      title: `${g.title} | Mallick Assist Service`,
      description: g.summary,
      image,
      type: "article",
    });
    return {
      ...head,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: g.title,
            description: g.summary,
            image,
            datePublished: g.published_at,
            dateModified: g.updated_at,
            mainEntityOfPage: absoluteUrl(`/guides/${g.slug}`, locale),
            inLanguage: g.lang,
            author: { "@type": "Organization", name: "Mallick Assist Service", url: SITE },
            publisher: { "@type": "Organization", name: "Mallick Assist Service", url: SITE },
          }),
        },
      ],
    };
  },
  component: GuidePage,
  notFoundComponent: GuideNotFound,
});

function GuideNotFound() {
  const t = useCopy(COPY);
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="font-display text-2xl font-extrabold text-primary">{t.notFoundTitle}</h1>
      <Link
        to="/guides"
        className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"
      >
        {t.allGuides}
      </Link>
    </div>
  );
}

function GuidePage() {
  const g = Route.useLoaderData();
  const wa = useWaLink();
  const t = useCopy(COPY);
  const locale = useLocale();
  const cta = GUIDE_CTAS[g.cta];
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <Link
        to="/guides"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-bright hover:underline"
      >
        <ArrowLeft className="size-4" /> {t.allGuides}
      </Link>
      <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight text-primary sm:text-4xl">
        {g.title}
      </h1>
      <p className="mt-3 text-lg text-muted-foreground">{g.summary}</p>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="size-4" /> {readingMinutes(g.body)} {t.minRead}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CalendarCheck className="size-4" /> {t.lastChecked}{" "}
          {format(parseISO(g.last_checked), "d MMMM yyyy", { locale: dateLocale(locale) })}
        </span>
      </p>
      {g.cover_path && (
        <img
          src={guideCoverUrl(g.cover_path)}
          alt=""
          className="mt-8 aspect-[16/9] w-full rounded-3xl object-cover"
        />
      )}

      <div className="mt-6">
        <GuideBody body={g.body} />
      </div>

      <p className="mt-10 text-sm text-muted-foreground">
        Rules and prices change. We check our guides regularly, but always confirm with the official
        source linked above before you rely on it.
      </p>

      <aside className="mt-8 rounded-3xl bg-hero p-7 text-primary-foreground shadow-soft">
        <h2 className="font-display text-xl font-extrabold">{t.helpTitle}</h2>
        <p className="mt-2 text-primary-foreground/85">{t.helpText}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={wa(`Hello Mallick, I read your guide "${g.title}" and I need help.`)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-bold text-whatsapp-foreground hover:brightness-110"
          >
            <MessageCircle className="size-4" strokeWidth={2.5} /> {t.ask}
          </a>
          <Link
            to={cta.to}
            className="inline-flex items-center gap-2 rounded-full bg-background/15 px-5 py-3 text-sm font-bold hover:bg-background/25"
          >
            {cta.label[locale]} <ArrowRight className="size-4" />
          </Link>
        </div>
      </aside>
    </article>
  );
}
