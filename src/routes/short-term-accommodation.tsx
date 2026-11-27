import { createFileRoute } from "@tanstack/react-router";
import { Check, Bed, CalendarClock, ShieldCheck, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ServiceRequestForm } from "@/components/ServiceRequestForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { defineCopy, pageHead, useCopy } from "@/lib/i18n";

const COPY = defineCopy({
  en: {
    seoTitle: "Short Term Accommodation in Lithuania | Mallick Assist Service",
    seoDescription:
      "Furnished short-term stays in Lithuania for visitors, students arriving, and people in transition. Flexible check-in, vetted hosts, fast WhatsApp booking.",
    schemaName: "Short Term Accommodation in Lithuania",
    schemaDescription:
      "Furnished short-term stays for visitors, students and people in transition across Lithuania.",
    eyebrow: "Short Term Accommodation",
    title: "A safe place to land, from your first night",
    subtitle:
      "Just arriving for a few days or a few weeks? We set you up with a comfortable, vetted home so you can settle in without the stress.",
    cta: "Ask about a short stay",
    cards: [
      { t: "Furnished & ready", d: "Move in with everything you need from day one." },
      { t: "Flexible check-in", d: "Late arrival or odd hours? We work around your travel." },
      { t: "Vetted hosts", d: "Every stay is checked so you book with confidence." },
      { t: "Across Lithuania", d: "Vilnius, Kaunas, Klaipeda and more." },
    ],
    forTitle: "Perfect for",
    for: [
      "New arrivals before a long-term home",
      "Students starting the semester",
      "Business and work trips",
      "Family visiting from abroad",
      "Transition between apartments",
      "Anyone needing a few nights fast",
    ],
    howTitle: "How it works",
    how: [
      "Tell us your dates, city and budget on WhatsApp",
      "We send you vetted options to choose from",
      "We confirm the booking and check-in details",
      "We stay reachable through your whole stay",
    ],
    formTitle: "Request a short stay",
  },
  lt: {
    seoTitle: "Trumpalaikis apgyvendinimas Lietuvoje | Mallick Assist Service",
    seoDescription:
      "Įrengtas trumpalaikis būstas Lietuvoje svečiams, atvykstantiems studentams ir besikraustantiems. Lankstus įsikėlimas, patikrinti šeimininkai, greita rezervacija per WhatsApp.",
    schemaName: "Trumpalaikis apgyvendinimas Lietuvoje",
    schemaDescription:
      "Įrengtas trumpalaikis būstas svečiams, studentams ir besikraustantiems visoje Lietuvoje.",
    eyebrow: "Trumpalaikis apgyvendinimas",
    title: "Saugi vieta nuo pirmosios nakties",
    subtitle:
      "Atvykstate kelioms dienoms ar savaitėms? Surasime jums patogų, patikrintą būstą, kad įsikurtumėte be streso.",
    cta: "Klausti apie trumpalaikį būstą",
    cards: [
      { t: "Įrengta ir paruošta", d: "Įsikelkite ir nuo pirmos dienos turėkite viską, ko reikia." },
      {
        t: "Lankstus įsikėlimas",
        d: "Atvykstate vėlai ar neįprastu laiku? Prisitaikome prie jūsų kelionės.",
      },
      { t: "Patikrinti šeimininkai", d: "Kiekvieną būstą patikriname, kad rezervuotumėte ramiai." },
      { t: "Visoje Lietuvoje", d: "Vilnius, Kaunas, Klaipėda ir kiti miestai." },
    ],
    forTitle: "Puikiai tinka",
    for: [
      "Ką tik atvykusiems, kol randa ilgalaikį būstą",
      "Studentams, pradedantiems semestrą",
      "Verslo ir darbo kelionėms",
      "Iš užsienio atvykstantiems šeimos nariams",
      "Persikraustant iš vieno buto į kitą",
      "Visiems, kam greitai reikia kelių nakvynių",
    ],
    howTitle: "Kaip tai veikia",
    how: [
      "Parašykite mums per WhatsApp datas, miestą ir biudžetą",
      "Atsiųsime patikrintų pasiūlymų, iš kurių galėsite rinktis",
      "Patvirtiname rezervaciją ir įsikėlimo informaciją",
      "Esame pasiekiami visą jūsų viešnagės laiką",
    ],
    formTitle: "Užsakyti trumpalaikį būstą",
  },
});

const ICONS = [Bed, CalendarClock, ShieldCheck, MapPin];

export const Route = createFileRoute("/short-term-accommodation")({
  head: ({ match }) => {
    const locale = match.context.i18n.locale;
    const t = COPY[locale];
    return {
      ...pageHead({
        locale,
        path: "/short-term-accommodation",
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
  component: ShortTermPage,
});

function ShortTermPage() {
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
            <h2 className="font-display text-2xl font-extrabold text-primary">{t.forTitle}</h2>
            <ul className="mt-4 grid sm:grid-cols-2 gap-2 text-sm">
              {t.for.map((x) => (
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
        <ServiceRequestForm defaultService="Short Term Accommodation" title={t.formTitle} />
      </section>
    </>
  );
}
