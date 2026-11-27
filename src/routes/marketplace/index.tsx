import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { ListingBrowser } from "@/components/ListingBrowser";
import { SetupNotice } from "@/components/SetupNotice";
import { fetchPublishedListings } from "@/lib/listings";
import { defineCopy, pageHead, useCopy } from "@/lib/i18n";

const COPY = defineCopy({
  en: {
    seoTitle: "Marketplace: buy and sell items in Lithuania | Mallick Assist Service",
    seoDescription:
      "Browse items for sale from our community in Lithuania, or create an account and list your own with photos and video.",
    eyebrow: "Marketplace",
    title: "Buy and sell with our community",
    subtitle:
      "Items listed by people across Lithuania. Create a free account to list your own with photos and video.",
    sell: "Sell an item",
  },
  lt: {
    seoTitle: "Prekyvietė: pirkite ir parduokite daiktus Lietuvoje | Mallick Assist Service",
    seoDescription:
      "Peržiūrėkite mūsų bendruomenės parduodamus daiktus Lietuvoje arba susikurkite paskyrą ir įkelkite savo skelbimą su nuotraukomis ir vaizdo įrašu.",
    eyebrow: "Prekyvietė",
    title: "Pirkite ir parduokite mūsų bendruomenėje",
    subtitle:
      "Daiktai, kuriuos parduoda žmonės visoje Lietuvoje. Susikurkite nemokamą paskyrą ir įkelkite savo skelbimą su nuotraukomis ir vaizdo įrašu.",
    sell: "Parduoti daiktą",
  },
});

export const Route = createFileRoute("/marketplace/")({
  head: ({ match }) => {
    const locale = match.context.i18n.locale;
    const t = COPY[locale];
    return pageHead({ locale, path: "/marketplace", title: t.seoTitle, description: t.seoDescription });
  },
  loader: () => fetchPublishedListings("item"),
  component: MarketplacePage,
});

function MarketplacePage() {
  const data = Route.useLoaderData();
  const t = useCopy(COPY);

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle}>
        <Link
          to="/sell"
          search={{ type: "item" }}
          className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground shadow-soft hover:brightness-105"
        >
          {t.sell}
        </Link>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <SetupNotice />
        <ListingBrowser kind="item" listings={data} />
      </section>
    </>
  );
}
