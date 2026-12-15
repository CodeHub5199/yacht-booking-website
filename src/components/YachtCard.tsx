import Image from "next/image";
import { Button } from "@/components/Button";
import { site } from "@/lib/data";
import { formatINR, lowerFirst, whatsappLink } from "@/lib/format";
import type { Yacht } from "@/types";

export function YachtCard({ yacht }: { yacht: Yacht }) {
  const spec = `${yacht.lengthFt} ft ${lowerFirst(yacht.type)} · up to ${yacht.maxGuests} guests · ${lowerFirst(yacht.highlight)}`;
  const message = `Hi, I would like to enquire about ${yacht.name}.`;

  return (
    <article className="overflow-hidden rounded-card border border-sand-200 bg-white">
      <div className="relative aspect-[4/3] w-full">
        <Image
          src={yacht.image}
          alt={yacht.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 280px"
          className="object-cover"
          style={{ objectPosition: yacht.imagePosition ?? "center" }}
        />
      </div>
      <div className="px-[22px] pt-[22px] pb-6">
        <h3 className="text-h3 text-navy-900">{yacht.name}</h3>
        <p className="mt-2 text-small leading-normal text-ink-600">{spec}</p>
        <div className="mt-[18px] border-t border-sand-200 pt-4">
          <div className="text-caption text-ink-600">From</div>
          <div className="mt-0.5 text-[24px] font-bold text-navy-900">
            {formatINR(yacht.hourlyRate)}{" "}
            <span className="text-small font-medium text-ink-600">/ hour</span>
          </div>
          <div className="mt-1 text-caption text-ink-600">{yacht.minHours}-hour minimum</div>
        </div>
        <div className="mt-[18px] flex gap-2.5">
          <Button href={`/yachts/${yacht.slug}`} size="card" className="flex-1">
            Book
            <span className="sr-only"> {yacht.name}</span>
          </Button>
          <Button variant="whatsapp" size="card" href={whatsappLink(site.whatsapp, message)}>
            WhatsApp
            <span className="sr-only"> about {yacht.name}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
