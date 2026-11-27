import { createFileRoute } from "@tanstack/react-router";
import {
  ListingDetail,
  ListingNotFound,
  listingHead,
  loadListing,
} from "@/components/ListingDetail";

export const Route = createFileRoute("/hall-rentals/$id")({
  loader: ({ params }) => loadListing("hall", params.id),
  head: ({ loaderData, match }) => listingHead("hall", loaderData, match.context.i18n.locale),
  component: HallPage,
  notFoundComponent: () => <ListingNotFound kind="hall" />,
});

function HallPage() {
  return <ListingDetail listing={Route.useLoaderData()} />;
}
