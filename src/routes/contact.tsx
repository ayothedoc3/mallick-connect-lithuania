import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ServiceRequestForm } from "@/components/ServiceRequestForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TikTokIcon } from "@/components/icons";
import { useSiteSettings, useWaLink } from "@/lib/settings";
import { absoluteUrl, defineCopy, pageHead, useCopy } from "@/lib/i18n";

const COPY = defineCopy({
  en: {
    seoTitle: "Contact | Mallick Assist Service",
    seoDescription:
      "Get in touch with Mallick Assist Service on WhatsApp or by phone. Based in Lithuania, supporting the diaspora community.",
    schemaName: "Contact Mallick Assist Service",
    eyebrow: "Contact us",
    title: "One trusted contact for everything you need",
    subtitle: "WhatsApp is fastest. Most messages answered within minutes during working hours.",
    call: "Call",
    phone: "Phone",
    basedIn: "Based in",
    formTitle: "Send us a request",
  },
  lt: {
    seoTitle: "Kontaktai | Mallick Assist Service",
    seoDescription:
      "Susisiekite su Mallick Assist Service per WhatsApp arba telefonu. Esame Lietuvoje ir padedame diasporos bendruomenei.",
    schemaName: "Susisiekite su Mallick Assist Service",
    eyebrow: "Susisiekite",
    title: "Vienas patikimas kontaktas viskam, ko reikia",
    subtitle:
      "Greičiausia per WhatsApp. Darbo valandomis į daugumą žinučių atsakome per kelias minutes.",
    call: "Skambinti",
    phone: "Telefonas",
    basedIn: "Esame",
    formTitle: "Atsiųskite užklausą",
  },
});

export const Route = createFileRoute("/contact")({
  head: ({ match }) => {
    const locale = match.context.i18n.locale;
    const t = COPY[locale];
    return {
      ...pageHead({ locale, path: "/contact", title: t.seoTitle, description: t.seoDescription }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: t.schemaName,
            url: absoluteUrl("/contact", locale),
            mainEntity: {
              "@type": "LocalBusiness",
              name: "Mallick Assist Service",
              telephone: "+37062434541",
              areaServed: "Lithuania",
            },
          }),
        },
      ],
    };
  },
  component: ContactPage,
});

function ContactPage() {
  const site = useSiteSettings();
  const waLink = useWaLink();
  const t = useCopy(COPY);
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle}>
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton size="lg" />
          <a
            href={`tel:${site.phone}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-6 py-3.5 text-sm font-bold text-primary-foreground hover:bg-white/10"
          >
            <Phone className="size-4" /> {t.call} {site.phone_display}
          </a>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 grid lg:grid-cols-[1fr_1.2fr] gap-10 items-start">
        <div className="grid gap-4">
          {[
            {
              icon: MessageCircle,
              label: "WhatsApp",
              value: site.phone_display,
              href: waLink("Hello Mallick Assist Service!"),
            },
            { icon: Phone, label: t.phone, value: site.phone_display, href: `tel:${site.phone}` },
            { icon: MapPin, label: t.basedIn, value: site.city },
            { icon: TikTokIcon, label: "TikTok", value: site.tiktok_handle, href: site.tiktok_url },
          ].map((c) => {
            const inner = (
              <div className="rounded-2xl border border-border bg-card p-5 flex items-center gap-4 hover:border-primary-bright transition">
                <div className="grid size-12 place-items-center rounded-xl bg-secondary text-primary-bright shrink-0">
                  <c.icon className="size-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm text-muted-foreground">{c.label}</div>
                  <div className="mt-0.5 font-display font-extrabold text-primary truncate">
                    {c.value}
                  </div>
                </div>
              </div>
            );
            return c.href ? (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
              >
                {inner}
              </a>
            ) : (
              <div key={c.label}>{inner}</div>
            );
          })}
        </div>
        <ServiceRequestForm title={t.formTitle} />
      </section>
    </>
  );
}
