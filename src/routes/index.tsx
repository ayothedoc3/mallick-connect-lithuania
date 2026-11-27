import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Clock, HeartHandshake, MapPin, Quote, ShoppingBag, Tag } from "lucide-react";
import { ServiceCard } from "@/components/ServiceCard";
import { ListingCard } from "@/components/ListingCard";
import { FounderVideo } from "@/components/FounderVideo";
import { fetchPublishedListings, isFeatured } from "@/lib/listings";
import { ServiceRequestForm } from "@/components/ServiceRequestForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SERVICES } from "@/lib/site";
import { useSiteSettings } from "@/lib/settings";
import { absoluteUrl, defineCopy, pageHead, useCopy } from "@/lib/i18n";
import { SERVICE_COPY } from "@/i18n/common";

const COPY = defineCopy({
  en: {
    seoTitle: "Mallick Assist Service | Support Services in Lithuania",
    seoDescription:
      "Trusted support for accommodation, hall rentals, currency exchange, buying & selling, and import/export in Lithuania. One contact for everything you need.",
    schemaDescription:
      "Support and concierge service helping migrants, students, and diaspora communities in Lithuania with accommodation, hall rentals, currency exchange, buying and selling, and import/export.",
    heroTitle: "Your trusted contact in Lithuania",
    heroText:
      "Housing, event halls, currency exchange and shipping for students, families and the diaspora. Message us on WhatsApp and we'll handle the rest.",
    browseMarketplace: "Browse the marketplace",
    serviceLinks: ["Short stays", "Long-term housing", "Event halls", "Currency exchange", "Import & export"],
    founderVideoLabel: "Precious, our founder, on helping African students settle into Vilnius",
    founderVideoCaption: "Precious, our founder, on helping students settle into Vilnius",
    servicesTitle: "Six services. One trusted contact.",
    servicesText:
      "From your first night in Lithuania to shipping goods home. We handle the details so you don't have to.",
    prosQuestion: "Looking for a braider, chef or photographer?",
    prosLink: "Find a local pro in Vilnius",
    marketTitle: "Buy and sell with our community",
    marketText:
      "Furniture, electronics, kitchen items and more from people across Lithuania. Listing is free: add photos, a price and you're done.",
    browseAll: "Browse all items",
    sell: "Sell an item",
    noItems: "No items listed yet. Be the first to sell something.",
    howTitle: "How it works",
    step: "Step",
    steps: [
      { title: "Tell us what you need", text: "Send a WhatsApp message or fill in the short form below." },
      { title: "We confirm options", text: "We check availability and send you trusted options to choose from." },
      { title: "We stay with you", text: "We're with you from the first message until everything is settled." },
    ],
    whyTitle: "Built on trust. Powered by community.",
    whyText:
      "We're not a faceless agency. We're part of the diaspora community in Lithuania, and we treat every request like it's for family.",
    reasons: [
      { t: "Trusted by community", d: "Recommended across diaspora networks." },
      { t: "Local Lithuania support", d: "On-the-ground knowledge in every city." },
      { t: "Fast response", d: "Most WhatsApp messages answered within minutes." },
      { t: "Diaspora-friendly", d: "We speak your language, literally and figuratively." },
    ],
    stats: [
      ["500+", "Clients helped"],
      ["6", "Services"],
      ["24/7", "On WhatsApp"],
    ] as [string, string][],
    founderMessage: "A message from Precious, our founder",
    testimonialsTitle: "What our community says",
    quotes: ["\u201c", "\u201d"] as [string, string],
    testimonials: [
      { q: "They found me a great short-stay in Vilnius the same day I arrived. I felt cared for from minute one.", n: "Amaka O.", r: "New arrival, Vilnius" },
      { q: "Organized our wedding hall, decorations, and even helped with the currency exchange. One contact for everything.", n: "Ravi & Priya", r: "Wedding, Kaunas" },
      { q: "Shipped a container back home without stress. They handled paperwork I had no idea about.", n: "Samuel K.", r: "Import/Export client" },
    ],
    contactTitle: "Let's talk about what you need",
    contactText:
      "Send a WhatsApp message, give us a call, or fill in the form. We respond fast and we never spam.",
    whatsappAndCalls: "WhatsApp and calls",
    basedIn: "Based in",
  },
  lt: {
    seoTitle: "Mallick Assist Service | Pagalbos paslaugos Lietuvoje",
    seoDescription:
      "Patikima pagalba ieškant būsto, nuomojant sales, keičiant valiutą, perkant, parduodant, importuojant ir eksportuojant Lietuvoje. Vienas kontaktas viskam, ko reikia.",
    schemaDescription:
      "Pagalbos paslauga, padedanti migrantams, studentams ir diasporos bendruomenėms Lietuvoje: apgyvendinimas, salių nuoma, valiutos keitimas, pirkimas ir pardavimas, importas ir eksportas.",
    heroTitle: "Jūsų patikimas kontaktas Lietuvoje",
    heroText:
      "Būstas, renginių salės, valiutos keitimas ir prekių gabenimas studentams, šeimoms ir diasporai. Parašykite mums per WhatsApp, o visa kita padarysime mes.",
    browseMarketplace: "Žiūrėti prekyvietę",
    serviceLinks: ["Trumpalaikis būstas", "Ilgalaikis būstas", "Renginių salės", "Valiutos keitimas", "Importas ir eksportas"],
    founderVideoLabel: "Įkūrėjas Precious apie tai, kaip padeda Afrikos studentams įsikurti Vilniuje",
    founderVideoCaption: "Įkūrėjas Precious apie tai, kaip padeda studentams įsikurti Vilniuje",
    servicesTitle: "Šešios paslaugos. Vienas patikimas kontaktas.",
    servicesText:
      "Nuo pirmos nakties Lietuvoje iki prekių išsiuntimo namo. Smulkmenomis pasirūpiname mes.",
    prosQuestion: "Ieškote kasyčių pynėjos, virėjo ar fotografo?",
    prosLink: "Raskite vietos specialistą Vilniuje",
    marketTitle: "Pirkite ir parduokite mūsų bendruomenėje",
    marketText:
      "Baldai, elektronika, virtuvės reikmenys ir kiti daiktai iš žmonių visoje Lietuvoje. Skelbimas nemokamas: įkelkite nuotraukas, nurodykite kainą ir viskas.",
    browseAll: "Žiūrėti visus daiktus",
    sell: "Parduoti daiktą",
    noItems: "Daiktų dar nėra. Būkite pirmas, ką nors parduodantis.",
    howTitle: "Kaip tai veikia",
    step: "Žingsnis",
    steps: [
      { title: "Pasakykite, ko jums reikia", text: "Parašykite per WhatsApp arba užpildykite trumpą formą žemiau." },
      { title: "Pasiūlome galimybių", text: "Patikriname, kas laisva, ir atsiunčiame patikimų pasiūlymų, iš kurių galite rinktis." },
      { title: "Esame šalia", text: "Padedame nuo pirmos žinutės iki tol, kol viskas sutvarkyta." },
    ],
    whyTitle: "Pagrįsta pasitikėjimu. Kuriama bendruomenės.",
    whyText:
      "Nesame beveidė agentūra. Esame diasporos bendruomenės Lietuvoje dalis ir kiekvieną prašymą vykdome taip, lyg jis būtų mūsų šeimai.",
    reasons: [
      { t: "Bendruomenės pasitikėjimas", d: "Mus rekomenduoja diasporos tinkluose." },
      { t: "Pagalba vietoje, Lietuvoje", d: "Žinome, kaip viskas veikia kiekviename mieste." },
      { t: "Greitas atsakymas", d: "Į daugumą WhatsApp žinučių atsakome per kelias minutes." },
      { t: "Draugiški diasporai", d: "Kalbame jūsų kalba, tiesiogine ir perkeltine prasme." },
    ],
    stats: [
      ["500+", "Klientų sulaukė pagalbos"],
      ["6", "Paslaugos"],
      ["24/7", "Per WhatsApp"],
    ],
    founderMessage: "Žinutė iš mūsų įkūrėjo Precious",
    testimonialsTitle: "Ką sako mūsų bendruomenė",
    quotes: ["\u201e", "\u201c"],
    testimonials: [
      { q: "Tą pačią dieną, kai atvykau, jie man surado puikų trumpalaikį būstą Vilniuje. Nuo pirmos minutės jaučiausi pasirūpinta.", n: "Amaka O.", r: "Ką tik atvykusi, Vilnius" },
      { q: "Suorganizavo mūsų vestuvių salę, dekoracijas ir net padėjo pasikeisti valiutą. Vienas kontaktas viskam.", n: "Ravi ir Priya", r: "Vestuvės, Kaunas" },
      { q: "Be jokio streso išsiuntėme konteinerį namo. Jie sutvarkė dokumentus, apie kuriuos net neturėjau supratimo.", n: "Samuel K.", r: "Importo ir eksporto klientas" },
    ],
    contactTitle: "Pakalbėkime apie tai, ko jums reikia",
    contactText:
      "Parašykite per WhatsApp, paskambinkite arba užpildykite formą. Atsakome greitai ir niekada nesiunčiame šlamšto.",
    whatsappAndCalls: "WhatsApp ir skambučiai",
    basedIn: "Esame",
  },
});

export const Route = createFileRoute("/")({
  head: ({ match }) => {
    const locale = match.context.i18n.locale;
    const t = COPY[locale];
    return {
      ...pageHead({ locale, path: "/", title: t.seoTitle, description: t.seoDescription }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Mallick Assist Service",
            description: t.schemaDescription,
            telephone: "+37062434541",
            url: absoluteUrl("/", locale),
            address: { "@type": "PostalAddress", addressCountry: "LT", addressLocality: "Vilnius" },
            areaServed: "Lithuania",
          }),
        },
      ],
    };
  },
  // Featured items first, then the newest.
  loader: async () =>
    (await fetchPublishedListings("item", 12))
      .sort((a, b) => Number(isFeatured(b)) - Number(isFeatured(a)))
      .slice(0, 4),
  component: Home,
});

const TONES = ["navy", "blue", "yellow", "blue", "light", "navy"] as const;

const SERVICE_LINKS = [
  "/short-term-accommodation",
  "/long-term-accommodation",
  "/hall-rentals",
  "/currency-exchange",
  "/import-export",
] as const;

const REASON_ICONS = [HeartHandshake, MapPin, Clock, Sparkles];

const h2 = "font-display text-3xl sm:text-4xl font-extrabold text-primary";

function Home() {
  const site = useSiteSettings();
  const latest = Route.useLoaderData();
  const t = useCopy(COPY);
  const services = useCopy(SERVICE_COPY);
  return (
    <>
      {/* HERO */}
      <section className="bg-hero relative overflow-hidden text-primary-foreground">
        <div className="absolute inset-0 bg-grid-soft opacity-20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-20 lg:py-24 grid lg:grid-cols-[1.25fr_1fr] gap-12 items-center">
          <div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.02]">
              {t.heroTitle}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-primary-foreground/85">{t.heroText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <WhatsAppButton size="lg" />
              <Link
                to="/marketplace"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-6 py-3.5 text-base font-semibold hover:bg-white/10"
              >
                <ShoppingBag className="size-4" /> {t.browseMarketplace}
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {SERVICE_LINKS.map((to, i) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-primary-foreground/80 underline decoration-white/30 underline-offset-4 hover:text-accent hover:decoration-accent"
                  >
                    {t.serviceLinks[i]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <figure className="relative mx-auto w-full max-w-[300px] lg:mr-0 lg:max-w-[340px]">
            <div className="absolute -top-6 -right-6 size-56 rounded-full bg-accent/30 blur-3xl" />
            <FounderVideo
              video="mission"
              preview
              label={t.founderVideoLabel}
              className="relative"
            />
            <figcaption className="relative mt-4 text-center text-sm text-primary-foreground/80">
              {t.founderVideoCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* MARKETPLACE */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-center lg:gap-14">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold">{t.marketTitle}</h2>
            <p className="mt-3 max-w-md text-primary-foreground/80">{t.marketText}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/marketplace"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground shadow-soft hover:brightness-105"
              >
                <ShoppingBag className="size-4" /> {t.browseAll}
              </Link>
              <Link
                to="/sell"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-6 py-3.5 text-sm font-bold hover:bg-white/10"
              >
                <Tag className="size-4" /> {t.sell}
              </Link>
            </div>
          </div>
          {latest.length > 0 ? (
            <div className="marquee -mx-4 overflow-hidden sm:mx-0">
              {/* The list is shown twice so the loop has no gap; the copy is inert. */}
              <ul className="marquee-track flex w-max text-foreground">
                {[...latest, ...latest].map((l, i) => (
                  <li key={`${l.id}-${i}`} inert={i >= latest.length} className="w-60 shrink-0 pr-4">
                    <ListingCard listing={l} />
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="rounded-3xl border border-white/15 p-10 text-center text-primary-foreground/75">
              {t.noItems}
            </p>
          )}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h2 className={h2}>{t.servicesTitle}</h2>
          <p className="max-w-md text-muted-foreground">{t.servicesText}</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.slug} title={services[s.slug].title} description={services[s.slug].short} icon={s.icon} tone={TONES[i]} href={`/${s.slug}`} />
          ))}
        </div>
        <p className="mt-8 text-muted-foreground">
          {t.prosQuestion}{" "}
          <Link
            to="/services"
            hash="local-pros"
            className="font-semibold text-primary underline decoration-border underline-offset-4 hover:decoration-primary"
          >
            {t.prosLink}
          </Link>
        </p>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className={h2}>{t.howTitle}</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {t.steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-primary pt-5">
                <span className="font-display text-sm font-extrabold text-primary-bright">{t.step} {i + 1}</span>
                <h3 className="mt-1 font-display text-xl font-extrabold text-primary">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center">
        <div>
          <h2 className={h2}>{t.whyTitle}</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">{t.whyText}</p>
          <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {t.reasons.map((f, i) => {
              const Icon = REASON_ICONS[i];
              return (
              <li key={f.t} className="flex gap-3">
                <Icon className="mt-0.5 size-6 shrink-0 rounded-lg bg-accent p-1 text-accent-foreground" />
                <div>
                  <p className="font-display font-extrabold text-primary">{f.t}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
                </div>
              </li>
              );
            })}
          </ul>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-8">
            {t.stats.map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-3xl sm:text-4xl font-extrabold text-primary">{n}</dd>
                <dd className="mt-1 text-sm text-muted-foreground">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="mx-auto w-full max-w-[320px]">
          <FounderVideo video="intro" label={t.founderMessage} />
          <figcaption className="mt-4 text-center text-sm text-muted-foreground">
            {t.founderMessage}
          </figcaption>
        </figure>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className={h2}>{t.testimonialsTitle}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.testimonials.map((q) => (
              <figure key={q.n} className="rounded-3xl bg-card p-7 border border-border">
                <Quote className="size-7 text-accent" />
                <blockquote className="mt-3 text-foreground/90">{t.quotes[0]}{q.q}{t.quotes[1]}</blockquote>
                <figcaption className="mt-5">
                  <div className="font-bold text-primary">{q.n}</div>
                  <div className="text-sm text-muted-foreground">{q.r}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-7xl px-4 sm:px-6 py-20 grid lg:grid-cols-[1fr_1.1fr] gap-10 items-start">
        <div>
          <h2 className={h2}>{t.contactTitle}</h2>
          <p className="mt-4 max-w-md text-muted-foreground">{t.contactText}</p>
          <dl className="mt-8 grid gap-5">
            <ContactRow label={t.whatsappAndCalls} value={site.phone_display} href={`tel:${site.phone}`} />
            <ContactRow label={t.basedIn} value={site.city} />
            <ContactRow label="TikTok" value={site.tiktok_handle} href={site.tiktok_url} />
          </dl>
        </div>
        <ServiceRequestForm />
      </section>
    </>
  );
}

function ContactRow({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-display text-xl font-extrabold text-primary">
        {href ? (
          <a href={href} className="underline decoration-border underline-offset-4 hover:decoration-primary-bright">
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}
