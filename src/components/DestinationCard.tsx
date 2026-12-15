import Image from "next/image";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import type { Destination } from "@/types";

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <article className="overflow-hidden rounded-card border border-sand-200 bg-white">
      {destination.image ? (
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={destination.image}
            alt={`${destination.name} coastline`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 384px"
            className="object-cover"
          />
        </div>
      ) : (
        <ImagePlaceholder
          label={`Photo to be added: ${destination.name}`}
          className="aspect-[16/10]"
        />
      )}
      <div className="px-[26px] pt-6 pb-7">
        <h3 className="text-[24px] text-navy-900">{destination.name}</h3>
        <p className="mt-2.5 text-body leading-[1.6] text-ink-600">{destination.description}</p>
      </div>
    </article>
  );
}
