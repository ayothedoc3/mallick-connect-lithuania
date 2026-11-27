import { createFileRoute } from "@tanstack/react-router";
import { Check, Home, FileText, Users, Wallet } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ServiceRequestForm } from "@/components/ServiceRequestForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { defineCopy, pageHead, useCopy } from "@/lib/i18n";

const COPY = defineCopy({
  en: {
    seoTitle: "Long Term Accommodation in Lithuania | Mallick Assist Service",
    seoDescription:
      "Reliable long-term housing for migrants, students and families settling in Lithuania. Contract guidance in your language, deposit and utility help, roommate matching.",
    schemaName: "Long Term Accommodation in Lithuania",
    schemaDescription:
      "Long-term rental sourcing and settling-in support for migrants, students and families across Lithuania.",
    eyebrow: "Long Term Accommodation",
    title: "Find a place to truly call home",
    subtitle:
      "Settling in Lithuania for a year or more? We help you find the right rental and guide you through contracts, deposits and the details newcomers often miss.",
    cta: "Ask about long-term housing",
    cards: [
      { t: "6 to 12+ months", d: "Apartments and rooms for a real, settled stay." },
      { t: "Contract guidance", d: "We explain the lease in your language before you sign." },
      { t: "Deposits & utilities", d: "Help understanding deposits, bills and what is fair." },
      { t: "Roommate matching", d: "Share costs with vetted, like-minded people." },
    ],
    avoidTitle: "We help you avoid",
    avoid: [
      "Scam listings and fake landlords",
      "Unfair deposit terms",
      "Contracts you cannot read",
      "Hidden fees and surprise bills",
      "Losing your deposit at move-out",
    ],
    howTitle: "How it works",
    how: [
      "Share your budget, area and move-in date",
      "We source rentals that genuinely fit",
      "We arrange viewings and talk to landlords",
      "We support you through signing and after move-in",
    ],
    formTitle: "Request long-term housing",
  },
  lt: {
    seoTitle: "Ilgalaikis apgyvendinimas Lietuvoje | Mallick Assist Service",
    seoDescription:
      "Patikimas ilgalaikis būstas migrantams, studentams ir šeimoms, įsikuriantiems Lietuvoje. Sutarties paaiškinimas jūsų kalba, pagalba dėl užstato ir komunalinių mokesčių, kambariokų paieška.",
    schemaName: "Ilgalaikis apgyvendinimas Lietuvoje",
    schemaDescription:
      "Ilgalaikio nuomojamo būsto paieška ir pagalba įsikuriant migrantams, studentams ir šeimoms visoje Lietuvoje.",
    eyebrow: "Ilgalaikis apgyvendinimas",
    title: "Raskite vietą, kurią tikrai vadinsite namais",
    subtitle:
      "Įsikuriate Lietuvoje metams ar ilgiau? Padėsime rasti tinkamą būstą ir paaiškinsime sutartis, užstatus bei smulkmenas, kurias naujakuriai dažnai praleidžia.",
    cta: "Klausti apie ilgalaikį būstą",
    cards: [
      { t: "Nuo 6 iki 12+ mėnesių", d: "Butai ir kambariai ilgesniam gyvenimui vienoje vietoje." },
      { t: "Sutarties paaiškinimas", d: "Prieš pasirašant paaiškiname nuomos sutartį jūsų kalba." },
      {
        t: "Užstatai ir komunaliniai",
        d: "Padedame suprasti užstatus, sąskaitas ir kas yra sąžininga.",
      },
      {
        t: "Kambariokų paieška",
        d: "Dalinkitės išlaidomis su patikrintais, panašių pažiūrų žmonėmis.",
      },
    ],
    avoidTitle: "Padedame išvengti",
    avoid: [
      "Sukčių skelbimų ir netikrų nuomotojų",
      "Nesąžiningų užstato sąlygų",
      "Sutarčių, kurių negalite perskaityti",
      "Paslėptų mokesčių ir netikėtų sąskaitų",
      "Užstato praradimo išsikraustant",
    ],
    howTitle: "Kaip tai veikia",
    how: [
      "Nurodote biudžetą, rajoną ir įsikėlimo datą",
      "Surandame būstą, kuris jums tikrai tinka",
      "Suderiname apžiūras ir kalbamės su nuomotojais",
      "Padedame pasirašant sutartį ir įsikėlus",
    ],
    formTitle: "Užsakyti ilgalaikio būsto paiešką",
  },
});

const ICONS = [Home, FileText, Wallet, Users];

export const Route = createFileRoute("/long-term-accommodation")({
  head: ({ match }) => {
    const locale = match.context.i18n.locale;
    const t = COPY[locale];
    return {
      ...pageHead({
        locale,
        path: "/long-term-accommodation",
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
  component: LongTermPage,
});

function LongTermPage() {
  const t = useCopy(COPY);
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle}>
        <WhatsAppButton size="lg" label={t.cta} />
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.cards.map((c, i) => {
            const Icon = ICONS[i];
            return (
              <div key={c.t} className="rounded-3xl bg-card p-6 border border-border shadow-soft">
                <div className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
                  <Icon className="size-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold text-primary">{c.t}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{c.d}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-secondary/70 p-8">
            <h2 className="font-display text-2xl font-extrabold text-primary">{t.avoidTitle}</h2>
            <ul className="mt-4 grid gap-2 text-sm">
              {t.avoid.map((x) => (
                <li key={x} className="flex items-start gap-2">
                  <Check className="size-4 mt-0.5 text-primary-bright shrink-0" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-primary text-primary-foreground p-8">
            <h2 className="font-display text-2xl font-extrabold">{t.howTitle}</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {t.how.map((x) => (
                <li key={x} className="flex items-start gap-2">
                  <Check className="size-4 mt-0.5 text-accent shrink-0" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6 pb-20">
        <ServiceRequestForm defaultService="Long Term Accommodation" title={t.formTitle} />
      </section>
    </>
  );
}
