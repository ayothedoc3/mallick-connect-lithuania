import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ShoppingCart, Tag, Search, Handshake } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ServiceRequestForm } from "@/components/ServiceRequestForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { defineCopy, pageHead, useCopy, useLocale } from "@/lib/i18n";
import { CATEGORIES, label } from "@/lib/listings";

const COPY = defineCopy({
  en: {
    seoTitle: "Buying & Selling Items in Lithuania | Mallick Assist Service",
    seoDescription:
      "Find what you need and sell what you do not. We connect trusted buyers and sellers across the diaspora community in Lithuania.",
    schemaName: "Buying & Selling Items",
    schemaDescription:
      "Connecting trusted buyers and sellers in the diaspora community across Lithuania.",
    eyebrow: "Buying & Selling Items",
    title: "Buy what you need, sell what you do not",
    subtitle:
      "Setting up a new home or moving on? We connect you with trusted buyers and sellers in the community, so nothing goes to waste.",
    browse: "Browse the marketplace",
    sell: "Sell an item",
    cta: "Ask about buying or selling",
    cards: [
      { t: "We source items", d: "Tell us what you need and we find it for you." },
      { t: "We help you sell", d: "List your items to real, trusted buyers." },
      { t: "Trusted connections", d: "Deals within a community that vouches for itself." },
      { t: "Everyday essentials", d: "Furniture, electronics, appliances and more." },
    ],
    popularTitle: "Popular items",
    howTitle: "How it works",
    how: [
      "Send us what you want to buy or sell",
      "We match you with the right person",
      "We help agree a fair price",
      "You meet, exchange and you are done",
    ],
    formTitle: "Request buying or selling help",
  },
  lt: {
    seoTitle: "Daiktų pirkimas ir pardavimas Lietuvoje | Mallick Assist Service",
    seoDescription:
      "Raskite, ko jums reikia, ir parduokite tai, ko nebereikia. Suvedame patikimus pirkėjus ir pardavėjus diasporos bendruomenėje Lietuvoje.",
    schemaName: "Daiktų pirkimas ir pardavimas",
    schemaDescription:
      "Suvedame patikimus pirkėjus ir pardavėjus diasporos bendruomenėje visoje Lietuvoje.",
    eyebrow: "Daiktų pirkimas ir pardavimas",
    title: "Pirkite, ko reikia, parduokite, ko nebereikia",
    subtitle:
      "Įsikuriate naujuose namuose ar išsikraustote? Suvesime jus su patikimais pirkėjais ir pardavėjais bendruomenėje, kad niekas nenueitų veltui.",
    browse: "Žiūrėti prekyvietę",
    sell: "Parduoti daiktą",
    cta: "Klausti apie pirkimą ar pardavimą",
    cards: [
      { t: "Surandame daiktų", d: "Pasakykite, ko jums reikia, ir mes surasime." },
      { t: "Padedame parduoti", d: "Pasiūlykite savo daiktus tikriems, patikimiems pirkėjams." },
      { t: "Patikimi ryšiai", d: "Sandoriai bendruomenėje, kurioje žmonės vieni kitus pažįsta." },
      {
        t: "Kasdieniai būtiniausi daiktai",
        d: "Baldai, elektronika, buitinė technika ir dar daugiau.",
      },
    ],
    popularTitle: "Populiariausi daiktai",
    howTitle: "Kaip tai veikia",
    how: [
      "Parašykite, ką norite pirkti ar parduoti",
      "Suvedame jus su tinkamu žmogumi",
      "Padedame susitarti dėl sąžiningos kainos",
      "Susitinkate, apsikeičiate ir viskas",
    ],
    formTitle: "Užsakyti pagalbą perkant ar parduodant",
  },
});

const ICONS = [Search, Tag, Handshake, ShoppingCart];

export const Route = createFileRoute("/buying-selling")({
  head: ({ match }) => {
    const locale = match.context.i18n.locale;
    const t = COPY[locale];
    return {
      ...pageHead({
        locale,
        path: "/buying-selling",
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
  component: BuyingSellingPage,
});

function BuyingSellingPage() {
  const t = useCopy(COPY);
  const locale = useLocale();
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle}>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/marketplace"
            className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3.5 text-base font-bold text-accent-foreground shadow-soft hover:brightness-105"
          >
            {t.browse}
          </Link>
          <Link
            to="/sell"
            className="inline-flex items-center justify-center rounded-full border-2 border-white/40 px-6 py-3.5 text-base font-bold text-primary-foreground hover:bg-white/10"
          >
            {t.sell}
          </Link>
          <WhatsAppButton size="lg" label={t.cta} />
        </div>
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
            <h2 className="font-display text-2xl font-extrabold text-primary">{t.popularTitle}</h2>
            <ul className="mt-4 grid sm:grid-cols-2 gap-2 text-sm">
              {CATEGORIES.slice(0, 6).map((x) => (
                <li key={x} className="flex items-start gap-2">
                  <Check className="size-4 mt-0.5 text-primary-bright shrink-0" />
                  {label(x, locale)}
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
        <ServiceRequestForm defaultService="Buying & Selling Items" title={t.formTitle} />
      </section>
    </>
  );
}
