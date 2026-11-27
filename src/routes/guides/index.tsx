import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { fetchPublishedGuides, guideCoverUrl, readingMinutes } from "@/lib/guides";

const URL = "https://mallickassistservice.com/guides";
const TITLE = "Guides for newcomers in Vilnius | Mallick Assist Service";
const DESCRIPTION =
  "Practical guides for Nigerians, Cameroonians and other internationals settling in Vilnius: housing, money transfers, shipping, events and more.";

export const Route = createFileRoute("/guides/")({
  loader: () => fetchPublishedGuides("en"),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: GuidesPage,
});

function GuidesPage() {
  const guides = Route.useLoaderData();
  return (
    <>
      <PageHero
        eyebrow="Guides"
        title="Guides for life in Vilnius"
        subtitle="Straight answers for newcomers: finding a flat, sending money home, shipping, events and more. Written by the Mallick team."
      />
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        {guides.length === 0 ? (
          <p className="rounded-3xl bg-secondary/70 p-10 text-center text-muted-foreground">
            The first guides are on their way.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <Link
                key={g.id}
                to="/guides/$slug"
                params={{ slug: g.slug }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition hover:-translate-y-0.5 hover:border-primary"
              >
                {g.cover_path ? (
                  <img
                    src={guideCoverUrl(g.cover_path)}
                    alt=""
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                ) : (
                  <div className="bg-hero aspect-[16/9] w-full" />
                )}
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-display text-lg font-extrabold leading-snug text-primary">
                    {g.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{g.summary}</p>
                  <p className="mt-4 flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="size-4" /> {readingMinutes(g.body)} min read
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-primary-bright">
                      Read <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                    </span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
