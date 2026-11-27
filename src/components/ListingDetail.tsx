import { useState } from "react";
import { Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, BadgeCheck, MapPin, MessageCircle, Star } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Stars } from "@/components/Stars";
import { fetchProviderPage } from "@/lib/providers";
import { SetupNotice } from "@/components/SetupNotice";
import {
  fetchListing,
  label,
  mediaUrl,
  priceLabel,
  sortedMedia,
  type Listing,
  type ListingKind,
} from "@/lib/listings";
import { useSiteSettings, useWaLink } from "@/lib/settings";
import { BookingWidget } from "@/components/BookingWidget";
import { cn } from "@/lib/utils";
import { absoluteUrl, defineCopy, pageHead, useCopy, useLocale, type Locale } from "@/lib/i18n";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const BASE = {
  item: "/marketplace",
  service: "/services",
  stay: "/accommodation",
  hall: "/hall-rentals",
} as const satisfies Record<ListingKind, string>;

interface KindCopy {
  back: string;
  backLong: string;
  notFound: string;
  ask: string;
  connects: string;
  by: string;
  gone: string;
  titleSuffix: string;
}

const COPY = defineCopy({
  en: {
    kinds: {
      item: {
        back: "All items",
        backLong: "Back to marketplace",
        notFound: "Item not found",
        ask: "Ask about this item on WhatsApp",
        connects: "Messages go to Mallick Assist Service, who connect you with the seller.",
        by: "Listed by",
        gone: "This item has been sold.",
        titleSuffix: "Mallick Marketplace",
      },
      service: {
        back: "All services",
        backLong: "Back to services",
        notFound: "Service not found",
        ask: "Ask about this service on WhatsApp",
        connects: "Messages go to Mallick Assist Service, who connect you with the provider.",
        by: "Offered by",
        gone: "This service is no longer available.",
        titleSuffix: "Local services in Vilnius",
      },
      stay: {
        back: "All stays",
        backLong: "Back to accommodation",
        notFound: "Stay not found",
        ask: "Ask about this stay on WhatsApp",
        connects: "Messages go to Mallick Assist Service, who connect you with the host.",
        by: "Hosted with",
        gone: "This stay is no longer available.",
        titleSuffix: "Accommodation in Vilnius",
      },
      hall: {
        back: "All halls",
        backLong: "Back to hall rentals",
        notFound: "Hall not found",
        ask: "Ask about this hall on WhatsApp",
        connects: "Messages go to Mallick Assist Service, who connect you with the venue.",
        by: "Managed by",
        gone: "This hall is no longer available.",
        titleSuffix: "Event halls in Vilnius",
      },
    } as Record<ListingKind, KindCopy>,
    notFoundTitle: "Not found",
    notFoundText: "It may have been removed, or it is still waiting for review.",
    noPhoto: "No photo",
    show: (kind: "image" | "video", n: number) =>
      `Show ${kind === "image" ? "photo" : "video"} ${n}`,
    video: "Video",
    condition: "Condition",
    upTo: (n: number) => `Up to ${n} guests`,
    description: "Description",
    verified: "Verified by Mallick",
    noReviews: "No reviews yet",
    seeProfile: "See profile and reviews",
    writeReview: "Used this service? Write a review",
  },
  lt: {
    kinds: {
      item: {
        back: "Visi daiktai",
        backLong: "Grįžti į prekyvietę",
        notFound: "Daiktas nerastas",
        ask: "Klausti apie šį daiktą per WhatsApp",
        connects: "Žinutės siunčiamos Mallick Assist Service, kuri suveda jus su pardavėju.",
        by: "Skelbimą įkėlė",
        gone: "Šis daiktas jau parduotas.",
        titleSuffix: "Mallick prekyvietė",
      },
      service: {
        back: "Visos paslaugos",
        backLong: "Grįžti į paslaugas",
        notFound: "Paslauga nerasta",
        ask: "Klausti apie šią paslaugą per WhatsApp",
        connects:
          "Žinutės siunčiamos Mallick Assist Service, kuri suveda jus su paslaugos teikėju.",
        by: "Paslaugą teikia",
        gone: "Ši paslauga nebeteikiama.",
        titleSuffix: "Vietos paslaugos Vilniuje",
      },
      stay: {
        back: "Visas būstas",
        backLong: "Grįžti į apgyvendinimą",
        notFound: "Būstas nerastas",
        ask: "Klausti apie šį būstą per WhatsApp",
        connects: "Žinutės siunčiamos Mallick Assist Service, kuri suveda jus su šeimininku.",
        by: "Šeimininkas",
        gone: "Šis būstas nebėra laisvas.",
        titleSuffix: "Apgyvendinimas Vilniuje",
      },
      hall: {
        back: "Visos salės",
        backLong: "Grįžti į salių nuomą",
        notFound: "Salė nerasta",
        ask: "Klausti apie šią salę per WhatsApp",
        connects: "Žinutės siunčiamos Mallick Assist Service, kuri suveda jus su sale.",
        by: "Valdo",
        gone: "Ši salė nebėra laisva.",
        titleSuffix: "Renginių salės Vilniuje",
      },
    },
    notFoundTitle: "Nerasta",
    notFoundText: "Galbūt skelbimas pašalintas arba dar laukia peržiūros.",
    noPhoto: "Nuotraukos nėra",
    show: (kind: "image" | "video", n: number) =>
      `Rodyti ${kind === "image" ? "nuotrauką" : "vaizdo įrašą"} ${n}`,
    video: "Vaizdo įrašas",
    condition: "Būklė",
    upTo: (n: number) => `Iki ${n} svečių`,
    description: "Aprašymas",
    verified: "Patikrinta Mallick",
    noReviews: "Atsiliepimų dar nėra",
    seeProfile: "Žiūrėti profilį ir atsiliepimus",
    writeReview: "Naudojotės šia paslauga? Parašykite atsiliepimą",
  },
});

const NOUN = { item: "item", service: "service", stay: "stay", hall: "hall" } as const;

export function listingPath(l: Pick<Listing, "id" | "kind">) {
  return `${BASE[l.kind]}/${l.id}`;
}

/** Route loader: the listing, or a 404 if it's missing, not yet approved, or the other kind. */
export async function loadListing(kind: ListingKind, id: string) {
  if (!UUID.test(id)) throw notFound();
  const listing = await fetchListing(id);
  if (!listing || listing.kind !== kind) throw notFound();
  return listing;
}

/** Page title, preview metadata and structured data for search engines. */
export function listingHead(kind: ListingKind, listing: Listing | undefined, locale: Locale) {
  const t = COPY[locale];
  const copy = t.kinds[kind];
  if (!listing) return { meta: [{ title: `${t.notFoundTitle} | Mallick Assist Service` }] };
  const url = absoluteUrl(listingPath(listing), locale);
  const cover = sortedMedia(listing).find((m) => m.kind === "image");
  const image = cover ? mediaUrl(cover.storage_path) : undefined;
  const title = `${listing.title} - ${priceLabel(listing, locale)} | ${copy.titleSuffix}`;
  const description = listing.description.replace(/\s+/g, " ").slice(0, 155);
  const offer = {
    "@type": "Offer",
    url,
    priceCurrency: "EUR",
    ...(listing.price_eur !== null ? { price: listing.price_eur } : {}),
  };
  const structured =
    kind === "item"
      ? {
          "@context": "https://schema.org",
          "@type": "Product",
          name: listing.title,
          description: listing.description,
          category: listing.category,
          ...(image ? { image } : {}),
          offers: {
            ...offer,
            availability:
              listing.status === "sold"
                ? "https://schema.org/SoldOut"
                : "https://schema.org/InStock",
            itemCondition:
              listing.condition === "New"
                ? "https://schema.org/NewCondition"
                : "https://schema.org/UsedCondition",
          },
        }
      : {
          "@context": "https://schema.org",
          "@type": "Service",
          name: listing.title,
          description: listing.description,
          serviceType: listing.category,
          areaServed: listing.city || "Vilnius",
          ...(image ? { image } : {}),
          offers: offer,
        };
  const head = pageHead({
    locale,
    path: listingPath(listing),
    title,
    description,
    image,
    type: "website",
  });
  return {
    meta: [
      ...head.meta.filter((m) => !("property" in m && m.property === "og:type")),
      { property: "og:type", content: kind === "item" ? "product" : "website" },
      ...(image ? [{ name: "twitter:image", content: image }] : []),
    ],
    links: head.links,
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structured) }],
  };
}

export function ListingNotFound({ kind }: { kind: ListingKind }) {
  const t = useCopy(COPY);
  const copy = t.kinds[kind];
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="font-display text-2xl font-extrabold text-primary">{copy.notFound}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{t.notFoundText}</p>
      <Link
        to={BASE[kind]}
        className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-primary-bright"
      >
        {copy.backLong}
      </Link>
    </div>
  );
}

export function ListingDetail({ listing }: { listing: Listing }) {
  const locale = useLocale();
  const t = COPY[locale];
  const copy = t.kinds[listing.kind];
  const waLink = useWaLink();
  const [active, setActive] = useState(0);

  const media = sortedMedia(listing);
  const current = media[Math.min(active, media.length - 1)];
  const gone = listing.status === "sold";
  const site = useSiteSettings();
  const canBook =
    (listing.kind === "stay" || listing.kind === "hall") &&
    site.payments_enabled &&
    listing.price_eur !== null &&
    Boolean(listing.deposit_eur);
  // Staff read these messages, so they stay in English.
  const message = `Hello Mallick Assist Service, I'm interested in the ${NOUN[listing.kind]} "${listing.title}" (${priceLabel(listing, "en")}). ${absoluteUrl(listingPath(listing), "en")}`;

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
      <SetupNotice />
      <Link
        to={BASE[listing.kind]}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-bright hover:underline"
      >
        <ArrowLeft className="size-4" /> {copy.back}
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="overflow-hidden rounded-3xl border border-border bg-secondary">
            {current ? (
              current.kind === "video" ? (
                <video
                  key={current.id}
                  src={mediaUrl(current.storage_path)}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-[4/3] w-full bg-black object-contain"
                />
              ) : (
                <img
                  src={mediaUrl(current.storage_path)}
                  alt={listing.title}
                  className="aspect-[4/3] w-full object-contain"
                />
              )
            ) : (
              <div className="grid aspect-[4/3] place-items-center text-sm text-muted-foreground">
                {t.noPhoto}
              </div>
            )}
          </div>

          {media.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {media.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={t.show(m.kind, i + 1)}
                  className={cn(
                    "relative size-20 shrink-0 overflow-hidden rounded-xl border-2 bg-secondary",
                    i === active ? "border-primary-bright" : "border-transparent",
                  )}
                >
                  {m.kind === "image" ? (
                    <img src={mediaUrl(m.storage_path)} alt="" className="size-full object-cover" />
                  ) : (
                    <video
                      src={`${mediaUrl(m.storage_path)}#t=0.1`}
                      preload="metadata"
                      muted
                      playsInline
                      className="size-full object-cover"
                    />
                  )}
                  {m.kind === "video" && (
                    <span className="absolute inset-x-0 bottom-0 bg-primary/80 py-0.5 text-center text-[10px] font-semibold text-primary-foreground">
                      {t.video}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="font-display text-3xl font-extrabold text-primary">
            {priceLabel(listing, locale)}
          </p>
          <h1 className="mt-1 font-display text-xl font-bold">{listing.title}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span>{label(listing.category, locale)}</span>
            {listing.condition && (
              <span>
                {t.condition}: {label(listing.condition, locale)}
              </span>
            )}
            {listing.capacity && <span>{t.upTo(listing.capacity)}</span>}
            {listing.city && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" /> {listing.city}
              </span>
            )}
          </p>

          {gone ? (
            <p className="mt-6 rounded-2xl bg-secondary p-4 text-sm font-semibold text-primary">
              {copy.gone}
            </p>
          ) : (
            <a
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-bold text-whatsapp-foreground shadow-soft hover:brightness-110"
            >
              <MessageCircle className="size-4" strokeWidth={2.5} /> {copy.ask}
            </a>
          )}
          <p className="mt-2 text-xs text-muted-foreground">{copy.connects}</p>
          {!gone && canBook && <BookingWidget listing={listing} />}

          <h2 className="mt-8 font-display text-lg font-extrabold text-primary">{t.description}</h2>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-foreground/90">
            {listing.description}
          </p>
          {listing.kind === "service" ? (
            <ProviderCard userId={listing.user_id} />
          ) : (
            listing.seller_name &&
            listing.kind === "item" && (
              <p className="mt-6 text-xs text-muted-foreground">
                {copy.by} {listing.seller_name.split(" ")[0]}
              </p>
            )
          )}
        </div>
      </div>
    </section>
  );
}

function ProviderCard({ userId }: { userId: string }) {
  const t = useCopy(COPY);
  const q = useQuery({ queryKey: ["provider", userId], queryFn: () => fetchProviderPage(userId) });
  if (!q.data) return null;
  const { profile, rating } = q.data;
  return (
    <div className="mt-8">
      <Link
        to="/pros/$id"
        params={{ id: userId }}
        className="flex items-center gap-4 rounded-3xl border border-border bg-card p-4 transition-colors hover:border-primary"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary font-display text-lg font-extrabold text-accent">
          {profile.display_name.charAt(0).toUpperCase()}
        </span>
        <span className="min-w-0">
          <span className="flex items-center gap-1.5 font-display font-extrabold text-primary">
            {profile.display_name}
            {profile.verified && (
              <BadgeCheck className="size-4 text-primary-bright" aria-label={t.verified} />
            )}
          </span>
          <span className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
            {rating ? (
              <>
                <Stars value={Number(rating.average)} /> {Number(rating.average).toFixed(1)} (
                {rating.count})
              </>
            ) : (
              t.noReviews
            )}
            <span className="font-semibold text-primary-bright">{t.seeProfile}</span>
          </span>
        </span>
      </Link>
      <Link
        to="/pros/$id"
        params={{ id: userId }}
        hash="review"
        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground"
      >
        <Star className="size-4" strokeWidth={2.5} /> {t.writeReview}
      </Link>
    </div>
  );
}
