import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ServiceRequestForm } from "@/components/ServiceRequestForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ListingBrowser } from "@/components/ListingBrowser";
import { SetupNotice } from "@/components/SetupNotice";
import { fetchPublishedListings } from "@/lib/listings";
import { fetchProviderBadges } from "@/lib/providers";
import { defineCopy, pageHead, useCopy } from "@/lib/i18n";

const COPY = defineCopy({
  en: {
    seoTitle: "Local pros in Vilnius: braiders, chefs and more | Mallick Assist Service",
    seoDescription:
      "Find braiders, chefs, photographers and other local pros in Vilnius, or list your own service. Message Mallick on WhatsApp and we'll connect you.",
    eyebrow: "Services",
    title: "Local pros in Vilnius",
    subtitle:
      "Braiders, chefs, photographers and more from our community. Message us on WhatsApp and we'll connect you.",
    offer: "Offer your service",
    formTitle: "Request any service",
  },
  lt: {
    seoTitle: "Vietos specialistai Vilniuje: kasyčių pynėjos, virėjai ir kiti | Mallick Assist Service",
    seoDescription:
      "Raskite kasyčių pynėjas, virėjus, fotografus ir kitus vietos specialistus Vilniuje arba pasiūlykite savo paslaugą. Parašykite Mallick per WhatsApp ir mes jus suvesime.",
    eyebrow: "Paslaugos",
    title: "Vietos specialistai Vilniuje",
    subtitle:
      "Kasyčių pynėjos, virėjai, fotografai ir kiti mūsų bendruomenės specialistai. Parašykite mums per WhatsApp ir mes jus suvesime.",
    offer: "Siūlyti paslaugą",
    formTitle: "Užsakyti bet kokią paslaugą",
  },
});

export const Route = createFileRoute("/services/")({
  head: ({ match }) => {
    const locale = match.context.i18n.locale;
    const t = COPY[locale];
    return pageHead({ locale, path: "/services", title: t.seoTitle, description: t.seoDescription });
  },
  loader: async () => {
    const pros = await fetchPublishedListings("service");
    const badges = await fetchProviderBadges([...new Set(pros.map((l) => l.user_id))]);
    return {
      pros,
      verified: Object.fromEntries(Object.entries(badges).map(([id, b]) => [id, b.verified])),
    };
  },
  component: ServicesPage,
});

function ServicesPage() {
  const { pros, verified } = Route.useLoaderData();
  const t = useCopy(COPY);
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle}>
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton size="lg" />
          <Link
            to="/sell"
            search={{ type: "service" }}
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-6 py-3.5 text-base font-semibold hover:bg-white/10"
          >
            <Plus className="size-4" /> {t.offer}
          </Link>
        </div>
      </PageHero>

      <section id="local-pros" className="mx-auto max-w-7xl scroll-mt-20 px-4 sm:px-6 py-12">
        <SetupNotice />
        <ListingBrowser kind="service" listings={pros} verified={verified} />
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6 pb-20 pt-8">
        <ServiceRequestForm title={t.formTitle} />
      </section>
    </>
  );
}
