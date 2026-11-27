import { createFileRoute } from "@tanstack/react-router";
import { Check, PartyPopper, Users, Sparkles, Cake } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ListingBrowser } from "@/components/ListingBrowser";
import { fetchPublishedListings } from "@/lib/listings";
import { ServiceRequestForm } from "@/components/ServiceRequestForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { defineCopy, pageHead, useCopy } from "@/lib/i18n";

const COPY = defineCopy({
  en: {
    seoTitle: "Hall Rentals in Lithuania | Mallick Assist Service",
    seoDescription:
      "Event halls for weddings, birthdays, conferences and community gatherings across Lithuania. We help you book and organize.",
    schemaName: "Hall Rentals in Lithuania",
    schemaDescription:
      "Booking and organization support for event halls: weddings, birthdays, conferences and cultural events across Lithuania.",
    eyebrow: "Hall Rentals",
    title: "Event halls for every celebration",
    subtitle:
      "From intimate gatherings to grand weddings, we help you find and book the right venue, and stay with you through the planning.",
    cta: "Ask about a hall",
    occasions: ["Weddings", "Birthdays", "Conferences", "Cultural events"],
    includedTitle: "What's included",
    includedText: "We don't just hand you keys. We help organize the day.",
    included: [
      "Venue scouting & booking",
      "Decoration coordination",
      "Catering connections",
      "Sound & lighting referrals",
      "Capacity planning",
      "Day-of support",
    ],
    availableTitle: "Available halls",
    availableText:
      "Venues you can book online with a deposit. Pick your date on any hall to see the price.",
    formTitle: "Request a hall booking",
  },
  lt: {
    seoTitle: "Salių nuoma Lietuvoje | Mallick Assist Service",
    seoDescription:
      "Renginių salės vestuvėms, gimtadieniams, konferencijoms ir bendruomenės susibūrimams visoje Lietuvoje. Padedame rezervuoti ir suorganizuoti.",
    schemaName: "Salių nuoma Lietuvoje",
    schemaDescription:
      "Pagalba rezervuojant ir organizuojant renginių sales: vestuvės, gimtadieniai, konferencijos ir kultūros renginiai visoje Lietuvoje.",
    eyebrow: "Salių nuoma",
    title: "Renginių salės kiekvienai šventei",
    subtitle:
      "Nuo jaukių susibūrimų iki didelių vestuvių: padedame surasti ir rezervuoti tinkamą vietą bei esame šalia visą planavimo laiką.",
    cta: "Klausti apie salę",
    occasions: ["Vestuvės", "Gimtadieniai", "Konferencijos", "Kultūros renginiai"],
    includedTitle: "Kas įskaičiuota",
    includedText: "Mes ne tik paduodame raktus. Padedame suorganizuoti visą dieną.",
    included: [
      "Vietos paieška ir rezervacija",
      "Dekoracijų koordinavimas",
      "Kateringo kontaktai",
      "Įgarsinimo ir apšvietimo rekomendacijos",
      "Svečių skaičiaus planavimas",
      "Pagalba renginio dieną",
    ],
    availableTitle: "Laisvos salės",
    availableText:
      "Vietos, kurias galite rezervuoti internetu sumokėję užstatą. Pasirinkite datą, kad pamatytumėte kainą.",
    formTitle: "Užsakyti salės rezervaciją",
  },
});

const ICONS = [PartyPopper, Cake, Users, Sparkles];

export const Route = createFileRoute("/hall-rentals/")({
  head: ({ match }) => {
    const locale = match.context.i18n.locale;
    const t = COPY[locale];
    return {
      ...pageHead({
        locale,
        path: "/hall-rentals",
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
  loader: () => fetchPublishedListings("hall"),
  component: HallRentalsPage,
});

function HallRentalsPage() {
  const catalogue = Route.useLoaderData();
  const t = useCopy(COPY);
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle}>
        <WhatsAppButton size="lg" label={t.cta} />
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.occasions.map((o, i) => {
            const Icon = ICONS[i];
            return (
              <div
                key={o}
                className="rounded-3xl bg-card p-6 border border-border text-center shadow-soft"
              >
                <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-secondary text-primary-bright">
                  <Icon className="size-7" />
                </div>
                <p className="mt-4 font-display text-lg font-extrabold text-primary">{o}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-3xl bg-primary text-primary-foreground p-8 sm:p-10 grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">{t.includedTitle}</h2>
            <p className="mt-2 text-primary-foreground/80">{t.includedText}</p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-3 text-sm">
            {t.included.map((x) => (
              <li key={x} className="flex items-start gap-2">
                <Check className="size-4 mt-0.5 text-accent shrink-0" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {catalogue.length > 0 && (
        <section id="book" className="scroll-mt-20 bg-secondary/60 py-16 mb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display text-3xl font-extrabold text-primary">
              {t.availableTitle}
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground">{t.availableText}</p>
            <div className="mt-8">
              <ListingBrowser kind="hall" listings={catalogue} />
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-3xl px-4 sm:px-6 pb-20">
        <ServiceRequestForm defaultService="Hall Rentals" title={t.formTitle} />
      </section>
    </>
  );
}
