import Link from "next/link";
import { site } from "@/lib/data";

/** Placeholder logo until the client supplies one (see TODO.md). */
export function Logo() {
  const [first, ...rest] = site.brand.split(" ");
  return (
    <Link href="/" aria-label={`${site.brand}, home`} className="flex items-center gap-3 no-underline">
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="19" className="fill-navy-900" />
        <path
          d="M7 22 Q12 17 17 22 T27 22 T34 22"
          fill="none"
          className="stroke-gold-500"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M9 28 Q14 24 19 28 T29 28"
          fill="none"
          className="stroke-sky-300"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span>
        <span className="block font-display text-2xl leading-none font-bold text-navy-900">{first}</span>
        <span className="mt-[5px] block text-[11px] font-semibold tracking-[0.34em] text-ocean-600 uppercase">
          {rest.join(" ")}
        </span>
      </span>
    </Link>
  );
}
