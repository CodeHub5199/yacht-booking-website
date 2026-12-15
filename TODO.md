# TODO: placeholders and open items

Nothing below was invented. Each item is either given as a placeholder in `data/*.json` or `docs/HANDOFF.md`, or is a gap in what was supplied.

## Content shown on the site as placeholders

| Where | Placeholder | Source |
| --- | --- | --- |
| Homepage, Guest reviews (3 cards) | `[Verified guest review: ...]` and `[Guest name], [City]` | `src/content/site-content.ts` (`reviews`) |
| Footer bottom bar | GSTIN shows `[TODO]` | `src/data/site.json` (`gstin`) |
| Yacht pages: Saffron Star 60, Marina Queen 80, Konkan Pearl 38 | Description shows `[TODO: client to supply]` | `src/data/yachts.json` |
| Same three yacht pages | "What is included" shows `[TODO: client to supply]` (empty `included`) | `src/data/yachts.json` |
| Same three yacht pages | `features` is empty, so the chips fall back to length, capacity and highlight from the data | `src/data/yachts.json`, `chipsFor()` in `src/app/yachts/[slug]/page.tsx` |

## Contact details, all marked as placeholders in `site.json`

`phone`, `whatsapp`, `email`, `address`, `hours`. The top bar, footer and every `wa.me` link use them. Confirm or replace them in `src/data/site.json`.

## Photos and branding

- [ ] Destination photos (Gateway of India, North Goa coast, Fort Kochi harbour). `DestinationCard` shows a labelled slot until `image` is set in `src/data/destinations.json`.
- [ ] Detail-page gallery photos (Deck, Cabin, Dining) for every yacht. The thumbnails are labelled slots and clicking one shows a placeholder.
- [ ] Logo (SVG) and favicon. The current logo is the placeholder from the design. `src/app/favicon.ico` is the Next.js default.
- [ ] Photo licences: `saffron-star-60.jpg` has an embedded copyright tag ("Quin Bisset 2013"), `hero-yacht.jpg` is from Unsplash, and the source of the other fleet photos is unconfirmed.
- [ ] Image sizes: `sea-breeze-45.jpg` is 236 x 236 px and is blurry on the detail page. Supply photos at least 1600 px wide.
- [ ] Brand name and domain ("Samudra Yachts" is a working name).

## Not built yet (out of scope for this phase)

- [ ] Payment gateway. "Reserve with UPI" opens an enquiry form that sends the details to the business WhatsApp number. No payment is taken and nothing is stored.
- [ ] Live availability. The date fields are collected but not checked.
- [ ] Footer links "Cancellation policy", "Payment options" and "FAQs" point to `#`. Privacy policy and terms pages are not linked at all.
- [ ] `/packages` and `/contact` routes. Package "Choose ..." buttons go to the quick-search card (`/#book`). "Get a custom quote" and "Talk to a yacht expert" go to the footer contact block.
- [ ] Open Graph images and `LocalBusiness` structured data for the Mumbai jetty.
- [ ] The `/yachts` list is a minimal page that filters by destination and guest capacity. It has no date or availability filtering.

## Questions for the client (from `docs/HANDOFF.md`)

- [ ] Real fleet list, hourly rates, minimum hours and capacities.
- [ ] Payment gateway (Razorpay, Cashfree or PayU) and GSTIN.
- [ ] Cancellation policy wording. The design assumes a full refund up to 72 hours before departure (`freeCancellationHours` in `site.json`).
- [ ] GST treatment. Prices are shown as GST-inclusive estimates.
- [ ] Verified guest reviews and real destination photos.

## Design notes

- Three colours are not in `samudra-yachts-handoff/tokens/tokens.css` but are named in the spec or used in the reference: `navy-800` #13294A and `gold-600` #B5852A (button hover states) and `ocean-50` #E3EEF6 (closing-CTA lead text). They are defined in `src/app/globals.css`.
- Yachts with a minimum above 2 hours (Marina Queen 80: 3 hours) have the shorter duration buttons disabled in the booking card.
