"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { site } from "@/lib/data";
import { whatsappLink } from "@/lib/format";

interface EnquiryDialogProps {
  open: boolean;
  onClose: () => void;
  /** One line per booking detail, built by the booking card */
  summary: string[];
  yachtName: string;
}

const field =
  "box-border h-[50px] w-full rounded-field-lg border border-sand-300 bg-white px-3.5 font-body text-body font-medium text-ink-900";
const label = "mb-2 block text-small font-semibold text-navy-900";

/**
 * Enquiry form opened by "Reserve with UPI". Phase 1: no payment and no backend.
 * Submitting opens WhatsApp to the business number with the details prefilled.
 */
export function EnquiryDialog({ open, onClose, summary, yachtName }: EnquiryDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = [
      `Hi, I would like to reserve ${yachtName}.`,
      ...summary,
      `Name: ${d.get("name")}`,
      `Phone: +91 ${d.get("phone")}`,
      `Email: ${d.get("email")}`,
      d.get("occasion") ? `Occasion: ${d.get("occasion")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(site.whatsapp, text), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="enquiry-title"
      onClose={() => {
        setSent(false);
        onClose();
      }}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-auto max-h-[calc(100dvh-32px)] w-[min(520px,calc(100%-32px))] overflow-y-auto rounded-card border-0 bg-white p-0 text-ink-900 shadow-float backdrop:bg-navy-900/60"
    >
      <div className="relative p-8 max-mobile:p-6">
        <button
          type="button"
          aria-label="Close enquiry form"
          onClick={() => ref.current?.close()}
          className="absolute top-4 right-4 inline-flex size-11 cursor-pointer items-center justify-center rounded-pill text-navy-900"
        >
          <X aria-hidden="true" size={22} />
        </button>
        <h2 id="enquiry-title" className="pr-10 text-[26px] text-navy-900">
          Reserve {yachtName}
        </h2>

        {sent ? (
          <div role="status" className="mt-5">
            <p className="text-body leading-[1.7] text-ink-700">
              Your enquiry is ready in WhatsApp. Send the message there and our team will confirm availability and
              the final price. No payment has been taken.
            </p>
            <Button className="mt-6" onClick={() => ref.current?.close()}>Done</Button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-5">
            <p className="text-small leading-[1.6] text-ink-600">
              Online payment is not live yet. Send us your details and our team will confirm the booking and share
              the advance payment options (UPI, cards, RuPay or netbanking).
            </p>
            <ul className="mt-4 rounded-field-lg bg-cream-50 p-4 text-small leading-[1.7] text-ink-700">
              {summary.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>

            <div className="mt-5 flex flex-col gap-4">
              <div>
                <label htmlFor="e-name" className={label}>Full name</label>
                <input id="e-name" name="name" required autoComplete="name" className={field} />
              </div>
              <div>
                <label htmlFor="e-phone" className={label}>Mobile number</label>
                <div className="flex">
                  <span
                    aria-hidden="true"
                    className="flex h-[50px] items-center rounded-l-field-lg border border-r-0 border-sand-300 bg-cream-50 px-3.5 text-body font-medium text-ink-700"
                  >
                    +91
                  </span>
                  <input
                    id="e-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    autoComplete="tel-national"
                    aria-describedby="e-phone-hint"
                    className={`${field} rounded-l-none`}
                  />
                </div>
                <p id="e-phone-hint" className="mt-1.5 text-caption text-ink-600">
                  10-digit Indian mobile number, without +91.
                </p>
              </div>
              <div>
                <label htmlFor="e-email" className={label}>Email</label>
                <input id="e-email" name="email" type="email" required autoComplete="email" className={field} />
              </div>
              <div>
                <label htmlFor="e-occasion" className={label}>Occasion (optional)</label>
                <input id="e-occasion" name="occasion" placeholder="Birthday, wedding, corporate day" className={field} />
              </div>
            </div>
            <Button type="submit" variant="accent" size="lg" className="mt-6 w-full">
              Send enquiry on WhatsApp
            </Button>
          </form>
        )}
      </div>
    </dialog>
  );
}
