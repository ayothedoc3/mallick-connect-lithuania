import { createFileRoute } from "@tanstack/react-router";
import { Check, ArrowLeftRight, ShieldCheck, Info, Banknote } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ServiceRequestForm } from "@/components/ServiceRequestForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { defineCopy, pageHead, useCopy } from "@/lib/i18n";

const COPY = defineCopy({
  en: {
    seoTitle: "Currency Exchange Assistance in Lithuania | Mallick Assist Service",
    seoDescription:
      "Guidance and trusted contacts for exchanging and sending money safely in Lithuania. We help you find fair rates and avoid scams.",
    schemaName: "Currency Exchange Assistance",
    schemaDescription:
      "Guidance and trusted referrals for currency exchange and money transfers in Lithuania.",
    eyebrow: "Currency Exchange Assistance",
    title: "Exchange and send money the safe way",
    subtitle:
      "New to Lithuania and unsure where to change or send money? We guide you to fair rates and trusted, transparent options.",
    cta: "Ask about exchange",
    cards: [
      { t: "Exchange guidance", d: "Where to change currency at a fair, honest rate." },
      { t: "Transfer help", d: "Sending money home, explained step by step." },
      { t: "Scam protection", d: "We help you steer clear of bad deals and fraud." },
    ],
    howTitle: "How we help",
    how: [
      "Pointing you to trusted exchange points",
      "Explaining rates and fees in plain language",
      "Help comparing transfer options",
      "Support in your own language",
    ],
    note: "We provide currency exchange as an assistance and referral service. We are not a licensed financial institution and do not hold or move your funds on your behalf.",
    formTitle: "Ask about currency exchange",
  },
  lt: {
    seoTitle: "Pagalba keičiant valiutą Lietuvoje | Mallick Assist Service",
    seoDescription:
      "Patarimai ir patikimi kontaktai, kaip saugiai keisti ir siųsti pinigus Lietuvoje. Padedame rasti sąžiningą kursą ir išvengti sukčių.",
    schemaName: "Pagalba keičiant valiutą",
    schemaDescription:
      "Patarimai ir patikimos rekomendacijos keičiant valiutą ir siunčiant pinigus Lietuvoje.",
    eyebrow: "Pagalba keičiant valiutą",
    title: "Keiskite ir siųskite pinigus saugiai",
    subtitle:
      "Neseniai atvykote į Lietuvą ir nežinote, kur pasikeisti ar išsiųsti pinigų? Nukreipsime jus į sąžiningus kursus ir patikimus, skaidrius būdus.",
    cta: "Klausti apie valiutos keitimą",
    cards: [
      { t: "Patarimai keičiant valiutą", d: "Kur pasikeisti valiutą sąžiningu ir aiškiu kursu." },
      {
        t: "Pagalba siunčiant pinigus",
        d: "Kaip išsiųsti pinigų namo, paaiškinta žingsnis po žingsnio.",
      },
      { t: "Apsauga nuo sukčių", d: "Padedame išvengti blogų sandorių ir apgavystių." },
    ],
    howTitle: "Kaip padedame",
    how: [
      "Nukreipiame į patikimas valiutos keityklas",
      "Paprastai paaiškiname kursus ir mokesčius",
      "Padedame palyginti pinigų siuntimo būdus",
      "Padedame jūsų gimtąja kalba",
    ],
    note: "Valiutos keitimo srityje teikiame pagalbos ir rekomendacijų paslaugą. Nesame licencijuota finansų įstaiga ir nelaikome bei neperduodame jūsų lėšų jūsų vardu.",
    formTitle: "Klausti apie valiutos keitimą",
  },
});

const ICONS = [ArrowLeftRight, Banknote, ShieldCheck];

export const Route = createFileRoute("/currency-exchange")({
  head: ({ match }) => {
    const locale = match.context.i18n.locale;
    const t = COPY[locale];
    return {
      ...pageHead({
        locale,
        path: "/currency-exchange",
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
  component: CurrencyExchangePage,
});

function CurrencyExchangePage() {
  const t = useCopy(COPY);
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle}>
        <WhatsAppButton size="lg" label={t.cta} />
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-3 gap-5">
          {t.cards.map((c, i) => {
            const Icon = ICONS[i];
            return (
              <div key={c.t} className="rounded-3xl bg-card p-6 border border-border shadow-soft">
                <div className="grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
                  <Icon className="size-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold text-primary">{c.t}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{c.d}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-3xl bg-secondary/70 p-8">
          <h2 className="font-display text-2xl font-extrabold text-primary">{t.howTitle}</h2>
          <ul className="mt-4 grid sm:grid-cols-2 gap-2 text-sm">
            {t.how.map((x) => (
              <li key={x} className="flex items-start gap-2">
                <Check className="size-4 mt-0.5 text-primary-bright shrink-0" />
                {x}
              </li>
            ))}
          </ul>
        </div>

        {/* Compliance note: this is assistance and referral, not a licensed exchange. */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground">
          <Info className="size-5 shrink-0 text-primary-bright" />
          <p>{t.note}</p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6 pb-20">
        <ServiceRequestForm defaultService="Currency Exchange Assistance" title={t.formTitle} />
      </section>
    </>
  );
}
