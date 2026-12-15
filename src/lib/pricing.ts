import { getAddOn, site } from "@/lib/data";

export interface QuoteInput {
  hourlyRate: number;
  hours: number;
  guests: number;
  catering: boolean;
  dj: boolean;
  photographer: boolean;
}

export interface Quote {
  charter: number;
  catering: number;
  dj: number;
  photographer: number;
  total: number;
  advance: number;
}

/**
 * charter  = hourlyRate x hours
 * catering = cateringOn ? thali x guests : 0
 * dj       = djOn ? dj price : 0
 * photo    = photoOn ? photographer price : 0
 * total    = sum
 * advance  = round(total x advancePercent / 100)
 *
 * Add-on prices and the advance percentage come from data/addons.json and data/site.json.
 */
export function calculateQuote(input: QuoteInput): Quote {
  const charter = input.hourlyRate * input.hours;
  const catering = input.catering ? getAddOn("thali").price * input.guests : 0;
  const dj = input.dj ? getAddOn("dj").price : 0;
  const photographer = input.photographer ? getAddOn("photographer").price : 0;
  const total = charter + catering + dj + photographer;
  const advance = Math.round((total * site.advancePercent) / 100);
  return { charter, catering, dj, photographer, total, advance };
}
