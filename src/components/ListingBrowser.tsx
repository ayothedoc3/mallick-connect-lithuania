import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { ListingCard } from "@/components/ListingCard";
import { defineCopy, useLocale } from "@/lib/i18n";
import {
  CATEGORIES,
  HALL_CATEGORIES,
  SERVICE_CATEGORIES,
  STAY_CATEGORIES,
  isFeatured,
  label,
  type Listing,
  type ListingKind,
} from "@/lib/listings";

const inputCls =
  "rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary-bright focus:ring-2 focus:ring-primary-bright/20";

const CATEGORY_LISTS = {
  item: CATEGORIES,
  service: SERVICE_CATEGORIES,
  stay: STAY_CATEGORIES,
  hall: HALL_CATEGORIES,
} as const satisfies Record<ListingKind, readonly string[]>;

const COPY = defineCopy({
  en: {
    category: "Category",
    allCategories: "All categories",
    tryAgain: "Try a different word or category.",
    kinds: {
      item: {
        search: "Search items",
        noMatch: "No items match your search",
        empty: "No items listed yet",
        emptyHint: "Be the first to list something.",
        cta: "Sell an item",
      },
      service: {
        search: "Search services, e.g. braids, catering",
        noMatch: "No services match your search",
        empty: "No services listed yet",
        emptyHint: "Braider, chef, photographer? Be the first to offer your service.",
        cta: "Offer your service",
      },
      stay: {
        search: "Search stays, e.g. studio, Naujamiestis",
        noMatch: "No stays match your search",
        empty: "No stays listed right now",
        emptyHint: "Message us on WhatsApp and we'll find one for you.",
        cta: null,
      },
      hall: {
        search: "Search halls, e.g. wedding, 100 guests",
        noMatch: "No halls match your search",
        empty: "No halls listed right now",
        emptyHint: "Message us on WhatsApp and we'll find one for your event.",
        cta: null,
      },
    } as Record<
      ListingKind,
      { search: string; noMatch: string; empty: string; emptyHint: string; cta: string | null }
    >,
  },
  lt: {
    category: "Kategorija",
    allCategories: "Visos kategorijos",
    tryAgain: "Pabandykite kitą žodį ar kategoriją.",
    kinds: {
      item: {
        search: "Ieškoti daiktų",
        noMatch: "Pagal jūsų paiešką daiktų nerasta",
        empty: "Daiktų dar nėra",
        emptyHint: "Būkite pirmas, įkėlęs skelbimą.",
        cta: "Parduoti daiktą",
      },
      service: {
        search: "Ieškoti paslaugų, pvz., kasytės, kateringas",
        noMatch: "Pagal jūsų paiešką paslaugų nerasta",
        empty: "Paslaugų dar nėra",
        emptyHint: "Pinate kasytes, gaminate maistą ar fotografuojate? Būkite pirmas, pasiūlęs savo paslaugą.",
        cta: "Siūlyti paslaugą",
      },
      stay: {
        search: "Ieškoti būsto, pvz., studija, Naujamiestis",
        noMatch: "Pagal jūsų paiešką būsto nerasta",
        empty: "Šiuo metu laisvo būsto nėra",
        emptyHint: "Parašykite mums per WhatsApp ir mes jums surasime.",
        cta: null,
      },
      hall: {
        search: "Ieškoti salių, pvz., vestuvės, 100 svečių",
        noMatch: "Pagal jūsų paiešką salių nerasta",
        empty: "Šiuo metu laisvų salių nėra",
        emptyHint: "Parašykite mums per WhatsApp ir mes surasime salę jūsų renginiui.",
        cta: null,
      },
    },
  },
});

/** Search, category filter and grid for approved listings of one kind. */
export function ListingBrowser({
  kind,
  listings,
  verified = {},
}: {
  kind: ListingKind;
  listings: Listing[];
  /** Service providers with the "Verified by Mallick" badge, by user id. */
  verified?: Record<string, boolean>;
}) {
  const locale = useLocale();
  const t = COPY[locale];
  const copy = t.kinds[kind];
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    return listings
      .filter(
        (l) =>
          (!category || l.category === category) &&
          (!term ||
            `${l.title} ${l.description} ${l.category} ${label(l.category, locale)} ${l.city ?? ""}`.toLowerCase().includes(term)),
      )
      .sort((a, b) => Number(isFeatured(b)) - Number(isFeatured(a)));
  }, [listings, q, category, locale]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={copy.search}
            className={`${inputCls} w-full pl-10`}
            aria-label={copy.search}
          />
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={inputCls}
          aria-label={t.category}
        >
          <option value="">{t.allCategories}</option>
          {(CATEGORY_LISTS[kind] as readonly string[]).map((c) => (
            <option key={c} value={c}>
              {label(c, locale)}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-8">
        {shown.length === 0 ? (
          <div className="rounded-3xl bg-secondary/70 p-10 text-center">
            <p className="font-display text-xl font-extrabold text-primary">
              {listings.length ? copy.noMatch : copy.empty}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {listings.length ? t.tryAgain : copy.emptyHint}
            </p>
            {copy.cta && (
              <Link
                to="/sell"
                search={{ type: kind as "item" | "service" }}
                className="mt-5 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-primary-bright"
              >
                {copy.cta}
              </Link>
            )}
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {shown.map((l) => (
              <ListingCard key={l.id} listing={l} verified={Boolean(verified[l.user_id])} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
