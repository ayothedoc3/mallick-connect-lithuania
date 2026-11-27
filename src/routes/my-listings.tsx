import { useEffect } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { DETAIL_ROUTE } from "@/components/ListingCard";
import { SetupNotice } from "@/components/SetupNotice";
import { ProviderProfileEditor } from "@/components/ProviderProfileEditor";
import { useAuth } from "@/lib/auth";
import { payToFeature } from "@/lib/payments";
import { useSiteSettings } from "@/lib/settings";
import {
  deleteListing,
  formatPrice,
  isFeatured,
  fetchMyListings,
  priceLabel,
  markListingSold,
  mediaUrl,
  sortedMedia,
  type Listing,
  type ListingStatus,
} from "@/lib/listings";
import { defineCopy, useFormatDate, useLocale } from "@/lib/i18n";

export const Route = createFileRoute("/my-listings")({
  validateSearch: (s: Record<string, unknown>): { featured?: 1 } => ({
    featured: s.featured === 1 || s.featured === "1" ? 1 : undefined,
  }),
  head: ({ match }) => ({
    meta: [
      { title: `${COPY[match.context.i18n.locale].title} | Mallick Assist Service` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: MyListingsPage,
});

const STATUS_CLS: Record<ListingStatus, string> = {
  pending: "bg-accent/30 text-primary",
  published: "bg-whatsapp/20 text-primary",
  sold: "bg-secondary text-muted-foreground",
  rejected: "bg-destructive/15 text-destructive",
};

const COPY = defineCopy({
  en: {
    title: "My listings",
    status: {
      pending: "Waiting for review",
      published: "Live",
      sold: "Sold",
      rejected: "Not approved",
    } as Record<ListingStatus, string>,
    paid: "Payment received. Your listing will show as Featured within a minute.",
    paymentFailed: "Payment couldn't be started.",
    markedSold: "Marked as sold.",
    updateFailed: "Could not update the listing.",
    deleted: "Listing deleted.",
    deleteFailed: "Could not delete the listing.",
    loading: "Loading…",
    add: "Add a listing",
    empty: "You have no listings yet",
    emptyHint: "Add photos, a video and a description of what you want to sell.",
    featuredUntil: "Featured until",
    view: "View",
    edit: "Edit",
    feature: (extend: boolean, price: string, days: number) =>
      `${extend ? "Extend featured" : "Feature it"}: ${price} for ${days} days`,
    unavailable: "Mark unavailable",
    markSold: "Mark as sold",
    confirmDelete: "Delete this listing and its photos and videos?",
    delete: "Delete",
  },
  lt: {
    title: "Mano skelbimai",
    status: {
      pending: "Laukia peržiūros",
      published: "Paskelbta",
      sold: "Parduota",
      rejected: "Nepatvirtinta",
    },
    paid: "Mokėjimas gautas. Per minutę jūsų skelbimas bus rodomas kaip išskirtinis.",
    paymentFailed: "Mokėjimo pradėti nepavyko.",
    markedSold: "Pažymėta kaip parduota.",
    updateFailed: "Skelbimo atnaujinti nepavyko.",
    deleted: "Skelbimas ištrintas.",
    deleteFailed: "Skelbimo ištrinti nepavyko.",
    loading: "Įkeliama…",
    add: "Pridėti skelbimą",
    empty: "Skelbimų dar neturite",
    emptyHint: "Įkelkite nuotraukų, vaizdo įrašą ir aprašykite, ką norite parduoti.",
    featuredUntil: "Išskirtinis iki",
    view: "Žiūrėti",
    edit: "Redaguoti",
    feature: (extend: boolean, price: string, days: number) =>
      `${extend ? "Pratęsti išskirtinį rodymą" : "Išskirti skelbimą"}: ${price} už ${days} d.`,
    unavailable: "Pažymėti kaip neteikiamą",
    markSold: "Pažymėti kaip parduotą",
    confirmDelete: "Ištrinti šį skelbimą kartu su nuotraukomis ir vaizdo įrašais?",
    delete: "Ištrinti",
  },
});

function MyListingsPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const site = useSiteSettings();
  const { featured } = Route.useSearch();
  const locale = useLocale();
  const t = COPY[locale];
  const formatDate = useFormatDate();

  useEffect(() => {
    if (featured) toast.success(t.paid);
  }, [featured, t]);

  const feature = useMutation({
    mutationFn: (l: Listing) => payToFeature(l.id),
    onError: (e) => toast.error(e instanceof Error ? e.message : t.paymentFailed),
  });

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth", search: { redirect: "/my-listings" } });
  }, [loading, user, navigate]);

  const { data, isLoading } = useQuery({
    queryKey: ["my-listings", user?.id],
    queryFn: () => fetchMyListings(user!.id),
    enabled: Boolean(user),
  });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["my-listings"] });
    queryClient.invalidateQueries({ queryKey: ["listings"] });
  };

  const sold = useMutation({
    mutationFn: (l: Listing) => markListingSold(l.id),
    onSuccess: () => {
      toast.success(t.markedSold);
      refresh();
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : t.updateFailed),
  });

  const remove = useMutation({
    mutationFn: (l: Listing) => deleteListing(l),
    onSuccess: () => {
      toast.success(t.deleted);
      refresh();
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : t.deleteFailed),
  });

  if (loading || !user) {
    return <div className="mx-auto max-w-3xl px-4 py-24 text-center text-sm text-muted-foreground">{t.loading}</div>;
  }

  return (
    <section className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
      <SetupNotice />
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-extrabold text-primary">{t.title}</h1>
        <Link
          to="/sell"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary-bright"
        >
          <Plus className="size-4" /> {t.add}
        </Link>
      </div>

      <ProviderProfileEditor userId={user.id} />

      <div className="mt-8 grid gap-4">
        {isLoading ? (
          <p className="py-10 text-center text-sm text-muted-foreground">{t.loading}</p>
        ) : !data || data.length === 0 ? (
          <div className="rounded-3xl bg-secondary/70 p-10 text-center">
            <p className="font-display text-xl font-extrabold text-primary">{t.empty}</p>
            <p className="mt-2 text-sm text-muted-foreground">{t.emptyHint}</p>
          </div>
        ) : (
          data.map((l) => {
            const cover = sortedMedia(l).find((m) => m.kind === "image");

            return (
              <article key={l.id} className="flex gap-4 rounded-3xl border border-border bg-card p-4 shadow-soft">
                <div className="size-24 shrink-0 overflow-hidden rounded-2xl bg-secondary sm:size-28">
                  {cover && <img src={mediaUrl(cover.storage_path)} alt="" className="size-full object-cover" />}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_CLS[l.status]}`}>{t.status[l.status]}</span>
                    <span className="text-xs text-muted-foreground">{formatDate(l.created_at)}</span>
                    {isFeatured(l) && (
                      <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
                        {t.featuredUntil} {formatDate(l.featured_until!)}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-1.5 truncate text-sm font-semibold">{l.title}</h2>
                  <p className="text-sm text-primary">{priceLabel(l, locale)}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-3 text-xs font-semibold">
                    {(l.status === "published" || l.status === "sold") && (
                      <Link to={DETAIL_ROUTE[l.kind]} params={{ id: l.id }} className="rounded-full border border-input px-3 py-1.5 hover:border-primary-bright">
                        {t.view}
                      </Link>
                    )}
                    {(l.kind === "item" || l.kind === "service") && (
                      <Link to="/sell" search={{ edit: l.id }} className="rounded-full border border-input px-3 py-1.5 hover:border-primary-bright">
                        {t.edit}
                      </Link>
                    )}
                    {site.payments_enabled && l.status === "published" && (l.kind === "item" || l.kind === "service") && (
                      <button
                        type="button"
                        disabled={feature.isPending}
                        onClick={() => feature.mutate(l)}
                        className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1.5 text-accent-foreground hover:brightness-105 disabled:opacity-60"
                      >
                        <Sparkles className="size-3.5" />
                        {t.feature(isFeatured(l), formatPrice(site.feature_price_eur, locale), site.feature_days)}
                      </button>
                    )}
                    {l.status === "published" && (
                      <button
                        type="button"
                        disabled={sold.isPending}
                        onClick={() => sold.mutate(l)}
                        className="rounded-full border border-input px-3 py-1.5 hover:border-primary-bright disabled:opacity-60"
                      >
                        {l.kind === "service" ? t.unavailable : t.markSold}
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={remove.isPending}
                      onClick={() => {
                        if (window.confirm(t.confirmDelete)) remove.mutate(l);
                      }}
                      className="rounded-full border border-destructive/40 px-3 py-1.5 text-destructive hover:bg-destructive/10 disabled:opacity-60"
                    >
                      {t.delete}
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
