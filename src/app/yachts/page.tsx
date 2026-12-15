import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { YachtCard } from "@/components/YachtCard";
import { destinations, yachts } from "@/lib/data";

export const metadata: Metadata = { title: "Yachts | Samudra Yachts" };

/** Fleet list. Filters by ?destination=<slug>&guests=<n> (capacity); date is accepted but availability is not live yet. */
export default function YachtsPage({ searchParams }: PageProps<"/yachts">) {
  return (
    <section className="py-16">
      <Container>
        <Suspense fallback={<SectionHeader eyebrow="Our fleet" title="All yachts" className="mb-12" />}>
          <FleetResults searchParams={searchParams} />
        </Suspense>
      </Container>
    </section>
  );
}

async function FleetResults({ searchParams }: { searchParams: PageProps<"/yachts">["searchParams"] }) {
  const params = await searchParams;
  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const destination = destinations.find((d) => d.slug === first(params.destination));
  const guests = Number(first(params.guests)) || 0;

  const list = yachts.filter(
    (y) => (!destination || y.destination === destination.slug) && y.maxGuests >= guests,
  );

  return (
    <>
        <SectionHeader
          eyebrow="Our fleet"
          title={destination ? `Yachts for ${destination.name}` : "All yachts"}
          description={guests ? `Showing yachts that carry ${guests} or more guests.` : undefined}
          className="mb-12"
        />
        {list.length ? (
          <div className="grid grid-cols-4 gap-grid max-tablet:grid-cols-2 max-mobile:grid-cols-1">
            {list.map((y) => (
              <YachtCard key={y.slug} yacht={y} />
            ))}
          </div>
        ) : (
          <p className="text-[17px] text-ink-600">
            No yacht matches these filters yet. Try another destination or group size, or message us on WhatsApp.
          </p>
        )}
    </>
  );
}
