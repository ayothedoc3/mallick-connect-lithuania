import type { ReactNode } from "react";
import { PageHero } from "@/components/PageHero";
import { useSiteSettings } from "@/lib/settings";
import { defineCopy, useCopy } from "@/lib/i18n";

const COPY = defineCopy({
  en: {
    updated: "Last updated 21 October 2026",
    registration: "registration number",
    email: "email",
    or: "or",
    whatsapp: "message us on WhatsApp at",
  },
  lt: {
    updated: "Atnaujinta 2026 m. lapkričio 27 d.",
    registration: "įmonės kodas",
    email: "rašykite el. paštu",
    or: "arba",
    whatsapp: "parašykite mums per WhatsApp numeriu",
  },
});

/** Who runs the site, as filled in under /precious → Site settings → Legal details. */
export function Operator() {
  const s = useSiteSettings();
  const t = useCopy(COPY);
  return (
    <>
      <strong>{s.legal_name}</strong>
      {s.company_code && (
        <>
          , {t.registration} {s.company_code}
        </>
      )}
      {s.legal_address && <>, {s.legal_address}</>}
    </>
  );
}

export function ContactLine() {
  const s = useSiteSettings();
  const t = useCopy(COPY);
  return (
    <>
      {s.contact_email ? (
        <>
          {t.email} <a href={`mailto:${s.contact_email}`}>{s.contact_email}</a> {t.or}{" "}
        </>
      ) : null}
      {t.whatsapp} {s.phone_display}
    </>
  );
}

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  const t = useCopy(COPY);
  return (
    <>
      <PageHero eyebrow={title} title={title} subtitle={t.updated} />
      <article className="legal mx-auto max-w-3xl px-4 sm:px-6 py-14 text-[15px] leading-relaxed text-foreground/90 [&_a]:font-semibold [&_a]:text-primary-bright [&_a]:underline [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-primary [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </article>
    </>
  );
}
