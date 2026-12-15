"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { EnquiryDialog } from "@/components/yacht/EnquiryDialog";
import { getAddOn, site } from "@/lib/data";
import { formatINR, whatsappLink } from "@/lib/format";
import { calculateQuote } from "@/lib/pricing";
import { useToday } from "@/lib/useToday";
import type { AddOn, Yacht } from "@/types";

const DURATIONS = [2, 3, 4, 6];
const DEFAULT_HOURS = 3;
const DEFAULT_GUESTS = 6;

const rowText = "flex items-center justify-between gap-4 text-body text-ink-700";
const optionRow =
  "flex cursor-pointer items-center justify-between gap-4 rounded-field-lg border border-sand-200 bg-white px-4 py-3.5 text-body";

function addOnDetail(addOn: AddOn) {
  const price = `${formatINR(addOn.price)}${addOn.unit === "per_guest" ? " / guest" : ""}`;
  return `(${price})`;
}

export function BookingCard({ yacht }: { yacht: Yacht }) {
  const thali = getAddOn("thali");
  const dj = getAddOn("dj");
  const photographer = getAddOn("photographer");

  const allowed = DURATIONS.filter((h) => h >= yacht.minHours);
  const [hours, setHours] = useState(allowed.includes(DEFAULT_HOURS) ? DEFAULT_HOURS : allowed[0]);
  const [guests, setGuests] = useState(Math.min(DEFAULT_GUESTS, yacht.maxGuests));
  const [date, setDate] = useState("");
  const [catering, setCatering] = useState(true);
  const [djOn, setDjOn] = useState(false);
  const [photoOn, setPhotoOn] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const today = useToday();

  const quote = calculateQuote({
    hourlyRate: yacht.hourlyRate,
    hours,
    guests,
    catering,
    dj: djOn,
    photographer: photoOn,
  });

  const addOnNames = [catering && thali.name, djOn && dj.name, photoOn && photographer.name].filter(Boolean);
  const summary = [
    `Yacht: ${yacht.name}`,
    `Date: ${date || "to be confirmed"}`,
    `Duration: ${hours} hours`,
    `Guests: ${guests}`,
    `Add-ons: ${addOnNames.length ? addOnNames.join(", ") : "none"}`,
    `Estimated total: ${formatINR(quote.total)} (reserve now: ${formatINR(quote.advance)})`,
  ];
  const waText = [`Hi, I would like to book ${yacht.name}.`, ...summary.slice(1)].join("\n");

  return (
    <aside
      aria-label={`Book ${yacht.name}`}
      className="sticky top-6 rounded-card border border-sand-200 bg-white p-8 shadow-sidebar max-tablet:static max-mobile:p-6"
    >
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <div className="text-caption text-ink-600">Starting from</div>
          <div className="text-[30px] font-bold text-navy-900">
            {formatINR(yacht.hourlyRate)}{" "}
            <span className="text-body font-medium text-ink-600">/ hour</span>
          </div>
        </div>
        <span className="rounded-pill bg-gold-100 px-2.5 py-1.5 text-xs font-semibold text-navy-900">
          Instant booking
        </span>
      </div>

      <div className="mt-7">
        <div id="dur-label" className="text-small font-semibold text-navy-900">Duration</div>
        <div role="group" aria-labelledby="dur-label" className="mt-2.5 grid grid-cols-4 gap-2">
          {DURATIONS.map((h) => {
            const on = h === hours;
            const disabled = h < yacht.minHours;
            return (
              <button
                key={h}
                type="button"
                aria-pressed={on}
                disabled={disabled}
                onClick={() => setHours(h)}
                className={`h-[46px] cursor-pointer rounded-field border border-sand-300 text-small font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                  on ? "border-navy-900 bg-navy-900 text-white" : "bg-white text-navy-900"
                }`}
              >
                {h} hours
              </button>
            );
          })}
        </div>
        {yacht.minHours > DURATIONS[0] && (
          <p className="mt-2 text-caption text-ink-600">{yacht.minHours}-hour minimum on this yacht.</p>
        )}
      </div>

      <div className="mt-6">
        <div className="text-small font-semibold text-navy-900">Guests</div>
        <div className="mt-2.5 flex items-center justify-between rounded-field-lg border border-sand-300 px-2.5 py-2">
          <button
            type="button"
            aria-label="Remove one guest"
            disabled={guests <= 1}
            onClick={() => setGuests((g) => Math.max(1, g - 1))}
            className="size-11 cursor-pointer rounded-full border border-navy-900 bg-white text-xl font-semibold text-navy-900 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span aria-hidden="true">−</span>
          </button>
          <span className="text-[16px] font-semibold text-navy-900" aria-live="polite">
            {guests} {guests === 1 ? "guest" : "guests"}
          </span>
          <button
            type="button"
            aria-label="Add one guest"
            disabled={guests >= yacht.maxGuests}
            onClick={() => setGuests((g) => Math.min(yacht.maxGuests, g + 1))}
            className="size-11 cursor-pointer rounded-full border border-navy-900 bg-navy-900 text-xl font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span aria-hidden="true">+</span>
          </button>
        </div>
        <p className="sr-only">Up to {yacht.maxGuests} guests on this yacht.</p>
      </div>

      <div className="mt-6">
        <label htmlFor="b-date" className="mb-2.5 block text-small font-semibold text-navy-900">
          Date of sailing
        </label>
        <input
          id="b-date"
          type="date"
          min={today || undefined}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="box-border h-[50px] w-full rounded-field-lg border border-sand-300 bg-white px-3.5 font-body text-body font-medium text-ink-900"
        />
      </div>

      <fieldset className="mt-6 min-w-0 border-0 p-0">
        <legend className="mb-2.5 p-0 text-small font-semibold text-navy-900">Add-ons</legend>
        <div className="flex flex-col gap-2.5">
          <label className={optionRow}>
            <span>
              {thali.name} <span className="text-caption text-ink-600">{addOnDetail(thali)}</span>
            </span>
            <input type="checkbox" checked={catering} onChange={(e) => setCatering(e.target.checked)} className="size-5 cursor-pointer accent-navy-900" />
          </label>
          <label className={optionRow}>
            <span>
              {dj.name} <span className="text-caption text-ink-600">{addOnDetail(dj)}</span>
            </span>
            <input type="checkbox" checked={djOn} onChange={(e) => setDjOn(e.target.checked)} className="size-5 cursor-pointer accent-navy-900" />
          </label>
          <label className={optionRow}>
            <span>
              {photographer.name}, {photographer.note.toLowerCase()}{" "}
              <span className="text-caption text-ink-600">{addOnDetail(photographer)}</span>
            </span>
            <input type="checkbox" checked={photoOn} onChange={(e) => setPhotoOn(e.target.checked)} className="size-5 cursor-pointer accent-navy-900" />
          </label>
        </div>
      </fieldset>

      <div className="mt-7 border-t border-sand-200 pt-[22px]">
        <div className={rowText}>
          <span>Yacht charter · {hours} hours</span>
          <span className="font-semibold text-navy-900">{formatINR(quote.charter)}</span>
        </div>
        <div className={`${rowText} mt-2.5`}>
          <span>Catering</span>
          <span className="font-semibold text-navy-900">{catering ? formatINR(quote.catering) : "Not added"}</span>
        </div>
        <div className={`${rowText} mt-2.5`}>
          <span>DJ and sound</span>
          <span className="font-semibold text-navy-900">{djOn ? formatINR(quote.dj) : "Not added"}</span>
        </div>
        <div className={`${rowText} mt-2.5`}>
          <span>Photographer</span>
          <span className="font-semibold text-navy-900">{photoOn ? formatINR(quote.photographer) : "Not added"}</span>
        </div>
        <div className={`${rowText} mt-[18px] border-t border-sand-200 pt-[18px] text-[17px]`}>
          <span className="font-bold text-navy-900">Estimated total</span>
          <span className="text-[22px] font-bold text-navy-900" aria-live="polite" aria-atomic="true">
            {formatINR(quote.total)}
          </span>
        </div>
        <div className={`${rowText} mt-2 text-small`}>
          <span>Reserve now ({site.advancePercent}%)</span>
          <span className="font-semibold text-ocean-600" aria-live="polite" aria-atomic="true">
            {formatINR(quote.advance)}
          </span>
        </div>
      </div>

      <Button variant="accent" size="lg" className="mt-[26px] w-full" onClick={() => setEnquiryOpen(true)}>
        Reserve with UPI
      </Button>
      <Button
        variant="whatsapp"
        className="mt-3 w-full"
        href={whatsappLink(site.whatsapp, waText)}
      >
        Ask on WhatsApp
      </Button>
      <p className="mt-4 text-center text-caption leading-[1.6] text-ink-600">
        Final price confirmed by our team. GST invoice included.
      </p>

      <EnquiryDialog
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        summary={summary}
        yachtName={yacht.name}
      />
    </aside>
  );
}
