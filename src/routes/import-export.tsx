import { createFileRoute } from "@tanstack/react-router";
import { Check, Ship, Plane, Truck, FileCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ServiceRequestForm } from "@/components/ServiceRequestForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { defineCopy, pageHead, useCopy } from "@/lib/i18n";

const COPY = defineCopy({
  en: {
    seoTitle: "Import & Export Support | Mallick Assist Service",
    seoDescription:
      "Shipping, customs and logistics support for goods in and out of Lithuania. Trusted by the diaspora community.",
    schemaName: "Import & Export Support",
    schemaDescription:
      "Logistics, customs and shipping support for goods moving in and out of Lithuania: sea, air, road freight and customs clearance.",
    eyebrow: "Import & Export",
    title: "Ship with confidence in & out of Lithuania",
    subtitle:
      "From a single parcel to a full container, we help with logistics, paperwork and trusted shipping partners.",
    cta: "Ask about shipping",
    cards: [
      { t: "Sea freight", d: "Containers & LCL cargo to and from Lithuania." },
      { t: "Air freight", d: "Faster shipping for time-sensitive goods." },
      { t: "Road transport", d: "Across the EU and to neighboring regions." },
      { t: "Customs help", d: "Paperwork and customs clearance support." },
    ],
    whatTitle: "What we ship",
    what: [
      "Personal belongings",
      "Cars & vehicles",
      "Business goods",
      "Electronics",
      "Furniture",
      "Bulk cargo",
    ],
    whyTitle: "Why people trust us",
    why: [
      "Vetted shipping partners across continents",
      "Clear pricing, no hidden surprises",
      "Updates at every step of the journey",
      "Diaspora-focused, we know what matters",
    ],
    formTitle: "Request shipping support",
  },
  lt: {
    seoTitle: "Pagalba importuojant ir eksportuojant | Mallick Assist Service",
    seoDescription:
      "Pagalba gabenant prekes į Lietuvą ir iš jos, tvarkant muitinės formalumus ir logistiką. Ja pasitiki diasporos bendruomenė.",
    schemaName: "Pagalba importuojant ir eksportuojant",
    schemaDescription:
      "Logistikos, muitinės ir krovinių gabenimo pagalba prekėms, keliaujančioms į Lietuvą ir iš jos: jūrų, oro, kelių transportas ir muitinės procedūros.",
    eyebrow: "Importas ir eksportas",
    title: "Gabenkite prekes į Lietuvą ir iš jos ramiai",
    subtitle:
      "Nuo vieno siuntinio iki viso konteinerio: padedame su logistika, dokumentais ir patikimais vežėjais.",
    cta: "Klausti apie gabenimą",
    cards: [
      {
        t: "Jūrų transportas",
        d: "Konteineriai ir dalinių krovinių gabenimas į Lietuvą ir iš jos.",
      },
      { t: "Oro transportas", d: "Greitesnis gabenimas skubioms prekėms." },
      { t: "Kelių transportas", d: "Visoje ES ir į kaimynines šalis." },
      { t: "Pagalba su muitine", d: "Dokumentų ir muitinės procedūrų tvarkymas." },
    ],
    whatTitle: "Ką gabename",
    what: [
      "Asmeninius daiktus",
      "Automobilius ir kitas transporto priemones",
      "Verslo prekes",
      "Elektroniką",
      "Baldus",
      "Birius krovinius",
    ],
    whyTitle: "Kodėl mumis pasitiki",
    why: [
      "Patikrinti vežėjai skirtinguose žemynuose",
      "Aiškios kainos be netikėtumų",
      "Informuojame kiekviename kelionės etape",
      "Dirbame diasporai, todėl žinome, kas svarbu",
    ],
    formTitle: "Užsakyti pagalbą gabenant",
  },
});

const ICONS = [Ship, Plane, Truck, FileCheck];

export const Route = createFileRoute("/import-export")({
  head: ({ match }) => {
    const locale = match.context.i18n.locale;
    const t = COPY[locale];
    return {
      ...pageHead({
        locale,
        path: "/import-export",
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
  component: ImportExportPage,
});

function ImportExportPage() {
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
                <div className="grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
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
            <h2 className="font-display text-2xl font-extrabold text-primary">{t.whatTitle}</h2>
            <ul className="mt-4 grid sm:grid-cols-2 gap-2 text-sm">
              {t.what.map((x) => (
                <li key={x} className="flex items-start gap-2">
                  <Check className="size-4 mt-0.5 text-primary-bright" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-primary text-primary-foreground p-8">
            <h2 className="font-display text-2xl font-extrabold">{t.whyTitle}</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {t.why.map((x) => (
                <li key={x} className="flex items-start gap-2">
                  <Check className="size-4 mt-0.5 text-accent" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6 pb-20">
        <ServiceRequestForm defaultService="Import & Export" title={t.formTitle} />
      </section>
    </>
  );
}
