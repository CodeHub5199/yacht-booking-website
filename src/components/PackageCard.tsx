import { Button } from "@/components/Button";
import { formatINR } from "@/lib/format";
import type { Package } from "@/types";

/** "Celebration Package" -> "Celebration", "Goa Party Cruise" -> "Goa Party", "Sunset Cruise" stays whole. */
function ctaName(pkg: Package) {
  if (pkg.slug === "celebration") return "Celebration";
  if (pkg.slug === "goa-party-cruise") return "Goa Party";
  return pkg.name;
}

export function PackageCard({ pkg }: { pkg: Package }) {
  const featured = pkg.featured;
  return (
    <div
      className={`flex flex-col rounded-card border px-8 py-9 ${
        featured ? "border-navy-900 bg-navy-900 text-white" : "border-sand-200 bg-white"
      }`}
    >
      {featured ? (
        <div className="flex items-center justify-between">
          <span className="text-caption font-semibold tracking-[0.18em] text-gold-400 uppercase">
            {pkg.location}
          </span>
          <span className="rounded-pill bg-gold-500 px-3 py-1.5 text-xs font-bold text-navy-900">
            Most popular
          </span>
        </div>
      ) : (
        <div className="text-caption font-semibold tracking-[0.18em] text-ocean-600 uppercase">
          {pkg.location}
        </div>
      )}
      <h3 className={`mt-3 text-h3-lg ${featured ? "text-white" : "text-navy-900"}`}>{pkg.name}</h3>
      <p className={`mt-2.5 text-body leading-normal ${featured ? "text-mist-200" : "text-ink-600"}`}>
        {pkg.duration} · up to {pkg.maxGuests} guests
      </p>
      <div className={`mt-[22px] text-[36px] font-bold ${featured ? "text-white" : "text-navy-900"}`}>
        {formatINR(pkg.price)}
      </div>
      <ul className="mt-[26px] flex flex-1 flex-col gap-3.5">
        {pkg.includes.map((item) => (
          <li
            key={item}
            className={`flex items-start gap-3 text-body leading-normal ${featured ? "text-mist-100" : "text-ink-700"}`}
          >
            <span aria-hidden="true" className="mt-2 size-2 flex-none rounded-full bg-gold-500" />
            {item}
          </li>
        ))}
      </ul>
      <Button href="/#book" variant={featured ? "accent" : "outline"} className="mt-8">
        Choose {ctaName(pkg)}
      </Button>
    </div>
  );
}
