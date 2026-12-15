import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { BookingCard } from "@/components/yacht/BookingCard";
import { YachtGallery } from "@/components/yacht/YachtGallery";
import { getDestination, getYacht, site, yachts } from "@/lib/data";
import type { Yacht } from "@/types";

export function generateStaticParams() {
  return yachts.map((y) => ({ slug: y.slug }));
}

export async function generateMetadata({ params }: PageProps<"/yachts/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const yacht = getYacht(slug);
  if (!yacht) return {};
  return {
    title: `${yacht.name}: yacht details and booking | ${site.brand}`,
    description: `Charter ${yacht.name}, a ${yacht.lengthFt} ft ${yacht.type.toLowerCase()} for up to ${yacht.maxGuests} guests.`,
  };
}

const PLACEHOLDER = "[TODO: client to supply]";

/** Chips come from data. Yachts without a feature list fall back to fields that are in yachts.json. */
function chipsFor(yacht: Yacht): string[] {
  if (yacht.features.length) return yacht.features;
  return [`${yacht.lengthFt} ft length`, `Up to ${yacht.maxGuests} guests`, yacht.highlight];
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="overflow-hidden rounded-card border border-sand-200 bg-white px-8 py-[30px] max-mobile:px-6">
      <h2 className="text-[26px] text-navy-900">{title}</h2>
      {children}
    </section>
  );
}

export default async function YachtPage({ params }: PageProps<"/yachts/[slug]">) {
  const { slug } = await params;
  const yacht = getYacht(slug);
  if (!yacht) notFound();
  const destination = getDestination(yacht.destination);
  const included = yacht.included.length ? yacht.included : [PLACEHOLDER];

  return (
    <div className="pt-8 pb-24">
      <Container>
        <nav aria-label="Breadcrumb" className="text-small text-ink-600">
          <ol className="flex flex-wrap items-center gap-2.5">
            <li><Link href="/" className="text-ink-600 no-underline hover:text-navy-900">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/yachts" className="text-ink-600 no-underline hover:text-navy-900">Yachts</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-navy-900">{yacht.name}</li>
          </ol>
        </nav>

        <div className="mt-7 grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-start gap-12 max-tablet:grid-cols-1">
          <div>
            <YachtGallery yacht={yacht} />

            <div className="mt-10 text-caption font-semibold tracking-[0.2em] text-ocean-600 uppercase">
              {destination?.name} · {yacht.type}
            </div>
            <h1 className="mt-3 text-h1-detail text-navy-900 max-mobile:text-h2-sm">{yacht.name}</h1>
            <p className="mt-[18px] max-w-[640px] text-[17px] leading-[1.7] text-ink-700">{yacht.description}</p>

            <ul className="mt-6 flex flex-wrap gap-2.5">
              {chipsFor(yacht).map((chip) => (
                <li
                  key={chip}
                  className="inline-flex items-center rounded-pill border border-sand-200 bg-white px-3.5 py-2 text-small text-ink-900"
                >
                  {chip}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Card title="What is included">
                <ul className="mt-5 flex flex-col gap-3.5">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-body text-ink-700">
                      <span aria-hidden="true" className="mt-2 size-2 flex-none rounded-full bg-gold-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <div className="mt-6">
            <Card title="Cancellation and payment">
              <p className="mt-4 text-body leading-[1.7] text-ink-700">
                Full refund when you cancel up to {site.freeCancellationHours} hours before departure. Reserve with{" "}
                {site.advancePercent}% by UPI, card or netbanking, and pay the balance before you board.
              </p>
            </Card>
            </div>
          </div>

          <BookingCard yacht={yacht} />
        </div>
      </Container>
    </div>
  );
}
