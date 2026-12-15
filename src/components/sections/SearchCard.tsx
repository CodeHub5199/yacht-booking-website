"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { Button } from "@/components/Button";
import { guestRanges } from "@/content/site-content";
import { destinations } from "@/lib/data";
import { useToday } from "@/lib/useToday";

const field =
  "box-border h-[50px] w-full rounded-field border border-sand-300 bg-white px-3.5 font-body text-body font-medium text-ink-900";
const label = "mb-2 block text-caption font-semibold text-ink-700";

/** Quick search. Routes to /yachts?destination=&date=&guests= (fleet filtered by capacity). */
export function SearchCard() {
  const router = useRouter();
  const minDate = useToday();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    for (const key of ["destination", "date", "guests"]) {
      const value = String(data.get(key) ?? "");
      if (value) params.set(key, value);
    }
    router.push(`/yachts?${params.toString()}`);
  }

  return (
    <form
      id="book"
      onSubmit={onSubmit}
      aria-label="Search yachts"
      className="grid grid-cols-[1.4fr_1fr_1fr_auto] items-end gap-4 rounded-card bg-white p-5 shadow-float max-tablet:grid-cols-2 max-mobile:grid-cols-1"
    >
      <div>
        <label htmlFor="s-dest" className={label}>Destination</label>
        <select id="s-dest" name="destination" className={field}>
          {destinations.map((d) => (
            <option key={d.slug} value={d.slug}>{d.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="s-date" className={label}>Date of sailing</label>
        <input id="s-date" name="date" type="date" min={minDate || undefined} className={field} />
      </div>
      <div>
        <label htmlFor="s-guests" className={label}>Guests</label>
        <select id="s-guests" name="guests" className={field}>
          {guestRanges.map((g) => (
            <option key={g.label} value={g.max}>{g.label}</option>
          ))}
        </select>
      </div>
      <Button type="submit" className="h-[50px] px-7">
        Check availability
      </Button>
    </form>
  );
}
