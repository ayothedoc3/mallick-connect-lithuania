import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Bed, Home } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ListingBrowser } from "@/components/ListingBrowser";
import { fetchPublishedListings } from "@/lib/listings";
import { ServiceRequestForm } from "@/components/ServiceRequestForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { defineCopy, pageHead, useCopy } from "@/lib/i18n";

const COPY = defineCopy({
  en: {
    seoTitle: "Accommodation in Lithuania | Mallick Assist Service",
    seoDescription:
      "Trusted short-term and long-term accommodation across Lithuania for students, migrants, and visitors. Fast, safe, community-backed.",
    schemaName: "Accommodation Support in Lithuania",
    schemaDescription:
      "Short-term and long-term accommodation support for migrants, students and visitors across Lithuania.",
    eyebrow: "Accommodation",
    title: "Short & long-term stays you can trust",
    subtitle:
      "Whether you're arriving for a week or settling for a year, we connect you with safe, vetted homes in Lithuania.",
    cta: "Ask about accommodation",
    blocks: [
      {
        title: "Short Term Accommodation",
        desc: "Comfortable stays from one night to a few weeks. Perfect for visitors, business trips, students arriving, or transition periods.",
        bullets: [
          "Furnished apartments & rooms",
          "Flexible check-in",
          "Vetted hosts",
          "Vilnius, Kaunas, Klaipėda & more",
        ],
        link: "View short-term accommodation details",
      },
      {
        title: "Long Term Accommodation",
        desc: "Reliable housing for migrants, students and families. We help you find a home and navigate contracts in your language.",
        bullets: [
          "6 to 12+ month rentals",
          "Contract guidance",
          "Roommate matching",
          "Help with deposits & utilities",
        ],
        link: "View long-term accommodation details",
      },
    ],
    availableTitle: "Available stays",
    availableText:
      "Rooms, studios and apartments you can book online with a deposit. Pick your dates on any stay to see the price.",
    formTitle: "Request accommodation",
  },
  lt: {
    seoTitle: "Apgyvendinimas Lietuvoje | Mallick Assist Service",
    seoDescription:
      "Patikimas trumpalaikis ir ilgalaikis būstas visoje Lietuvoje studentams, migrantams ir svečiams. Greitai, saugiai, su bendruomenės pagalba.",
    schemaName: "Pagalba ieškant būsto Lietuvoje",
    schemaDescription:
      "Pagalba ieškant trumpalaikio ir ilgalaikio būsto migrantams, studentams ir svečiams visoje Lietuvoje.",
    eyebrow: "Apgyvendinimas",
    title: "Patikimas trumpalaikis ir ilgalaikis būstas",
    subtitle:
      "Atvykstate savaitei ar įsikuriate metams? Surasime jums saugų, patikrintą būstą Lietuvoje.",
    cta: "Klausti apie būstą",
    blocks: [
      {
        title: "Trumpalaikis apgyvendinimas",
        desc: "Patogus būstas nuo vienos nakties iki kelių savaičių. Puikiai tinka svečiams, verslo kelionėms, atvykstantiems studentams ar persikraustymo laikotarpiui.",
        bullets: [
          "Įrengti butai ir kambariai",
          "Lankstus įsikėlimas",
          "Patikrinti šeimininkai",
          "Vilnius, Kaunas, Klaipėda ir kiti miestai",
        ],
        link: "Plačiau apie trumpalaikį apgyvendinimą",
      },
      {
        title: "Ilgalaikis apgyvendinimas",
        desc: "Patikimas būstas migrantams, studentams ir šeimoms. Padedame rasti namus ir suprasti sutartis jūsų kalba.",
        bullets: [
          "Nuoma nuo 6 iki 12+ mėnesių",
          "Sutarties paaiškinimas",
          "Kambariokų paieška",
          "Pagalba dėl užstato ir komunalinių mokesčių",
        ],
        link: "Plačiau apie ilgalaikį apgyvendinimą",
      },
    ],
    availableTitle: "Laisvas būstas",
    availableText:
      "Kambariai, studijos ir butai, kuriuos galite rezervuoti internetu sumokėję užstatą. Pasirinkite datas, kad pamatytumėte kainą.",
    formTitle: "Užsakyti būsto paiešką",
  },
});

const BLOCKS = [
  { icon: Bed, href: "/short-term-accommodation", tone: "bg-primary text-primary-foreground" },
  { icon: Home, href: "/long-term-accommodation", tone: "bg-accent text-accent-foreground" },
] as const;

export const Route = createFileRoute("/accommodation/")({
  head: ({ match }) => {
    const locale = match.context.i18n.locale;
    const t = COPY[locale];
    return {
      ...pageHead({
        locale,
        path: "/accommodation",
        title: t.seoTitle,
        description: t.seoDescription,
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: t.schemaName,
            description: t.schemaDescription,
            areaServed: "Lithuania",
            provider: {
              "@type": "LocalBusiness",
              name: "Mallick Assist Service",
              telephone: "+37062434541",
            },
          }),
        },
      ],
    };
  },
  loader: () => fetchPublishedListings("stay"),
  component: AccommodationPage,
});

function AccommodationPage() {
  const catalogue = Route.useLoaderData();
  const t = useCopy(COPY);
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle}>
        <WhatsAppButton size="lg" label={t.cta} />
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 grid lg:grid-cols-2 gap-6">
        {t.blocks.map((b, i) => {
          const { icon: Icon, href, tone } = BLOCKS[i];
          return (
            <div key={href} className={`rounded-3xl p-8 ${tone} shadow-card`}>
              <div className="grid size-14 place-items-center rounded-2xl bg-white/95 text-primary">
                <Icon className="size-7" strokeWidth={2.2} />
              </div>
              <h2 className="mt-5 font-display text-2xl font-extrabold">{b.title}</h2>
              <p className="mt-2 opacity-90">{b.desc}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {b.bullets.map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <Check className="size-4 mt-0.5 shrink-0" />
                    {x}
                  </li>
                ))}
              </ul>
              <Link
                to={href}
                className="mt-6 inline-flex items-center gap-1 text-sm font-bold underline-offset-4 hover:underline"
              >
                {b.link}
              </Link>
            </div>
          );
        })}
      </section>

      {catalogue.length > 0 && (
        <section id="book" className="scroll-mt-20 bg-secondary/60 py-16 mb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display text-3xl font-extrabold text-primary">
              {t.availableTitle}
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground">{t.availableText}</p>
            <div className="mt-8">
              <ListingBrowser kind="stay" listings={catalogue} />
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-3xl px-4 sm:px-6 pb-20">
        <ServiceRequestForm defaultService="Short Term Accommodation" title={t.formTitle} />
      </section>
    </>
  );
}
