# Samudra Yachts design handoff

Version 1 · 15 December 2026

## Overview

This package specifies two screens for Samudra Yachts, a private yacht charter website for Indian customers: the homepage and the yacht details and booking page. Build them as a responsive front end that matches the design canvas pixel for pixel at 1440 px and adapts down to 360 px.

| Item | Detail |
| --- | --- |
| Design source | [Samudra Yachts - Website Design canvas](https://claude.ai/artifact/NNa7ScANbcgfKf9ukc2J5A) |
| Screens | Homepage (1440 px wide, about 6,000 px tall) · Yacht details and booking (1200 px content width) |
| Market | India: Mumbai, North Goa, Kochi. Prices in INR, `en-IN` number format (₹1,23,456) |
| Status | Demo design for client approval. Brand name, prices, contact details and reviews are placeholders |
| Out of scope for this phase | Real payments, admin panel, user accounts, live availability backend |

Open questions for the client:

- [ ] Final brand name, logo and domain ("Samudra Yachts" is a working name)
- [ ] Real fleet list, hourly rates, minimum hours and capacities
- [ ] Payment gateway choice (Razorpay, Cashfree or PayU) and GSTIN
- [ ] Cancellation policy wording (design assumes full refund up to 72 hours before departure)
- [ ] Verified guest reviews and real destination photos

## Design tokens

The palette is deep navy and warm gold on a cream ground. Define every value below as a CSS custom property or Tailwind theme token. Do not hard-code hex values in components.

### Colours

| Token | Hex | Use |
| --- | --- | --- |
| `navy-900` | #0B1D33 | Primary brand, dark sections, footer, primary buttons, headings |
| `ocean-600` | #1F5C8B | Eyebrows, links, add-on prices, closing CTA band |
| `ocean-100` | #D9E4EC | Image placeholder background |
| `sky-300` | #7FB3D5 | Logo lower wave only |
| `gold-500` | #C8962E | Accent buttons, bullet dots, "Most popular" badge, logo wave |
| `gold-400` | #E0B45A | Eyebrows and step numbers on navy |
| `gold-100` | #F3E7C9 | "Instant booking" pill |
| `cream-50` | #F6F3EC | Page background, nav background |
| `cream-100` | #EFEAE0 | Alternate section background (Destinations) |
| `sand-200` | #E4DED1 | Card borders, dividers |
| `sand-300` | #D6CFC0 | Form field borders |
| `ink-900` | #1C2430 | Body text on light |
| `ink-700` | #374151 | Labels, list text, review text |
| `ink-600` | #4B5563 | Secondary text, captions |
| `mist-100` | #E9E4D8 | Text on navy (hero lead, top bar) |
| `mist-200` | #D6DCE5 | Body text in Why Samudra |
| `mist-300` | #C9D1DC | Footer and feature-card text on navy |
| `white` | #FFFFFF | Cards, text on dark |

Overlays: hero image overlay `rgba(11,29,51,0.45)`; borders on navy `rgba(255,255,255,0.14)`; ghost button border `rgba(255,255,255,0.7)`.

### Typography

Load from Google Fonts: Playfair Display 600 and 700 for headings, Inter 400, 500, 600 and 700 for everything else. Fallbacks: `Georgia, serif` and `system-ui, sans-serif`.

| Style | Font | Size / line height | Weight | Notes |
| --- | --- | --- | --- | --- |
| Display (hero H1) | Playfair Display | 66 px / 1.05 | 700 | 44 px below 640 px |
| H2 section | Playfair Display | 46 px / 1.1 | 700 | 40 px for Add-ons and Reviews; 42 px in closing CTA |
| H1 detail page | Playfair Display | 52 px / 1.1 | 700 |  |
| H3 card large | Playfair Display | 28 px | 700 | Package titles |
| H3 card | Playfair Display | 23–24 px | 700 | Yacht and destination cards |
| H3 small | Playfair Display | 18–21 px | 700 | Add-ons, features, steps |
| Eyebrow | Inter | 13 px, letter-spacing 0.22em, uppercase | 600 | Hero eyebrow uses 0.24em |
| Lead | Inter | 17–18 px / 1.65 | 400 |  |
| Body | Inter | 15 px / 1.6 | 400 |  |
| Small | Inter | 14 px / 1.5–1.6 | 400 |  |
| Caption | Inter | 13 px | 400–600 |  |
| Price large | Inter | 36 px | 700 | Packages |
| Price card | Inter | 24 px | 700 | Yacht cards; unit "/ hour" at 14 px, 500, `ink-600` |
| Button | Inter | 15 px / 1 | 600 |  |

### Spacing, radius and elevation

| Token | Value |
| --- | --- |
| Container | max-width 1200 px, side padding 40 px (20 px below 640 px) |
| Section padding | 104 px top and bottom (72–96 px on some sections, see the homepage spec) |
| Grid gap | 24 px for 3- and 4-column grids, 20 px for 2-column |
| Radius | 999 px pills and buttons · 24 px large images · 20 px cards · 18 px feature cards · 16 px thumbnails · 14 px detail-page fields · 12 px search fields |
| Shadow, floating card | `0 24px 60px rgba(11,29,51,0.22)` (search) · `0 24px 60px rgba(11,29,51,0.12)` (booking sidebar) |
| Gold rule | 32 × 3 px, `gold-500`, above trust-strip titles |

## Components

Build these as reusable components first. Both pages are assembled from them.

### Buttons

All buttons are pills: radius 999 px, padding 15 × 24 px (13 × 22 px in the nav, 13 × 16 px in yacht cards), Inter 15 px 600, gap 8 px. Minimum touch target 44 px.

| Variant | Background | Text | Border | Used for |
| --- | --- | --- | --- | --- |
| Primary | `navy-900` | white | none | Book now, Book, Check availability |
| Accent | `gold-500` | `navy-900` | none | Book a yacht, Choose Celebration, Reserve with UPI |
| Ghost | transparent | white | 1.5 px `rgba(255,255,255,0.7)` | Secondary CTA on dark or image backgrounds |
| Outline | transparent | `navy-900` | 1.5 px `navy-900` | View all yachts, package CTAs on light cards |
| WhatsApp | white | `navy-900` | 1.5 px `navy-900` | Links to `https://wa.me/<number>` |

States not drawn in the canvas, to implement: hover darkens the background about 8% (gold to #B5852A, navy to #13294A); focus shows a 3 px `gold-400` outline with 2 px offset; disabled is 50% opacity with no pointer events.

### Cards

- **Base card:** white, 1 px `sand-200` border, radius 20 px, `overflow: hidden`.
- **Yacht card:** 4:3 image with `object-fit: cover`, then a 22 × 24 px body: name (H3), spec line ("45 ft motor yacht · up to 12 guests · AC cabin"), a divider, "From" caption, price with "/ hour", minimum hours, then a Book (primary, flex 1) and WhatsApp button row.
- **Package card:** 36 × 32 px padding, column flex so the CTA pins to the bottom. Location eyebrow, title, duration and guest line, 36 px price, a 4-item gold-dot list, full-width CTA. The featured variant is navy with white text, a gold "Most popular" pill and a gold CTA.
- **Add-on card:** 24 × 26 px row: title and caption on the left, price in `ocean-600` on the right, `white-space: nowrap`.
- **Destination card:** 16:10 image, then 24 × 26 px body with title and a short description.
- **Feature card on navy:** transparent, 1 px `rgba(255,255,255,0.14)` border, radius 18 px, padding 26 px, 28 px gold line icon, title, text.
- **Review card:** padding 30 × 28 px, quote at 16 px / 1.7, name and city at 14 px 600.

### Form fields

Height 50 px, 1 px `sand-300` border, radius 12 px (14 px on the detail page), padding 0 14 px, Inter 15 px 500, white background. Labels sit above, 13–14 px 600, margin 8–10 px. Every field has a real `<label for>`.

### Small elements

- **Bullet dot:** 8 px gold circle, 8 px from the top of its line, 12 px gap to the text.
- **Badge "Most popular":** `gold-500` fill, `navy-900` text, 12 px 700, padding 6 × 12 px, pill.
- **Spec chip (detail page):** white, 1 px `sand-200` border, pill, padding 8 × 14 px, 14 px text.
- **Step number:** 56 px navy circle, `gold-400` numeral in Playfair Display 22 px 700.
- **Icons:** 28 px inline SVG line icons, stroke 1.8 px, round caps and joins, `gold-400` on navy. Decorative icons get `aria-hidden="true"`. Use an icon set such as Lucide for production, with no emoji.
- **Logo:** 40 px navy circle with a gold wave (2.4 px stroke) above a `sky-300` wave (2 px), then the wordmark "Samudra" (Playfair 24 px 700) over "YACHTS" (Inter 11 px 600, letter-spacing 0.34em). This is a placeholder until the client supplies a logo.

## Homepage

The homepage is one long scrolling page of 12 sections, in this order. Nav links scroll to the section ids shown.

| # | Section | Id | Background | Layout and content |
| --- | --- | --- | --- | --- |
| 1 | Top bar |  | `navy-900` | 40 px tall, 13 px `mist-100` text. Left: jetty address. Right: hours, WhatsApp number, email (hidden below 1000 px) |
| 2 | Navigation |  | `cream-50`, 1 px `sand-200` bottom border | 84 px tall. Logo left; links Yachts, Packages, Add-ons, Destinations, How it works, Contact (15 px 500, 30 px gap); "Book now" primary button right |
| 3 | Hero |  | Full-bleed photo + 45% navy overlay | 760 px tall. Content vertically centred with 120 px bottom padding: gold eyebrow "PRIVATE YACHT CHARTER · MUMBAI · GOA · KOCHI", H1 "Sail the Arabian Sea in pure luxury" (max 760 px), lead (max 580 px), Accent "Book a yacht" + Ghost "Explore packages" |
| 4 | Quick search | `book` | White card, floating shadow | Overlaps the hero bottom by 56 px. Grid 1.4fr 1fr 1fr auto, gap 16, padding 20: Destination select, Date of sailing, Guests select, "Check availability" primary button |
| 5 | Trust strip |  | `cream-50` | Padding 112 / 72 px. 4 columns: gold rule, H3 19 px, 14 px text. Licensed captains · Free cancellation · UPI, cards and netbanking · GST invoice |
| 6 | Fleet | `yachts` | `cream-50` | Header row: eyebrow "Our fleet", H2 "Popular yachts on the Arabian coast", Outline "View all yachts" right. 4 yacht cards |
| 7 | Why Samudra |  | `navy-900` | Padding 104 px. 2 columns (1fr / 1.2fr, gap 64): left eyebrow, H2, text, Accent "Talk to a yacht expert"; right 2 × 2 feature cards |
| 8 | Packages | `packages` | `cream-50` | Centred header (max 680 px). 3 package cards, middle one featured |
| 9 | Add-ons | `add-ons` | `cream-50` | Padding 16 / 104 px. Header row with H2 "Make it yours" and a note right. 3 × 2 add-on cards |
| 10 | Destinations | `destinations` | `cream-100` | 3 destination cards |
| 11 | How it works | `how-it-works` | `cream-50` | Centred header, 4 numbered steps |
| 12 | Guest reviews |  | `cream-50` | 3 review cards (placeholder text) |
| 13 | Closing CTA |  | `ocean-600` | Padding 88 px. H2 "Planning a birthday, wedding or corporate day at sea?", lead, Accent "Get a custom quote" + Ghost "Chat on WhatsApp" |
| 14 | Footer | `contact` | `navy-900` | Grid 1.4fr 1fr 1fr 1.2fr, gap 40: brand and blurb · Explore links · Help links · Contact details. Bottom bar: © and GSTIN left, payment methods right |

### Content data

Keep this content in typed data files, not inline in components, so the client can edit it.

| Yacht | Type | Guests | Rate (₹ / hour) | Minimum | Spec line |
| --- | --- | --- | --- | --- | --- |
| Sea Breeze 45 | Motor yacht, 45 ft | 12 | 18,000 | 2 hours | AC cabin |
| Saffron Star 60 | Luxury yacht, 60 ft | 20 | 32,000 | 2 hours | Sun deck |
| Marina Queen 80 | Flybridge yacht, 80 ft | 30 | 55,000 | 3 hours | Lounge |
| Konkan Pearl 38 | Sailing yacht, 38 ft | 8 | 12,000 | 2 hours | Wind and motor |

| Package | Location | Duration | Guests | Price (₹) | Includes |
| --- | --- | --- | --- | --- | --- |
| Sunset Cruise | Mumbai | 3 hours | 10 | 24,999 | Captain and crew; soft drinks and snacks; Gateway of India to Marine Drive route; sunset photo stop |
| Celebration Package (featured) | Mumbai | 4 hours | 20 | 59,999 | Flower and rangoli decor; cake and DJ; veg or non-veg buffet for 20; hotel pick-up and drop |
| Goa Party Cruise | North Goa | Full day | 30 | 89,999 | Beach stop with water sports; Goan seafood lunch; music system; dolphin-spotting route |

| Add-on | Price (₹) | Unit |
| --- | --- | --- |
| Veg or non-veg thali | 650 | per guest |
| Photographer | 6,000 | 3 hours on board |
| DJ and sound system | 8,000 | per charter |
| Flower and rangoli decor | from 5,000 | starting price |
| Hotel pick-up and drop | 3,000 | within Mumbai city limits |
| Water sports in Goa | from 2,500 | jet ski, parasailing, banana ride |

Destinations: Mumbai Harbour (Gateway of India, Elephanta route, Marine Drive sunset), North Goa Coast (Calangute, Candolim, Fort Aguada), Kochi Backwaters (Fort Kochi harbour, Vypeen).

## Yacht details and booking page

The detail page pairs a photo gallery and yacht information (left, 1.5fr) with a sticky booking card (right, 1fr, gap 48 px, `top: 24px`). The booking card recalculates the price live. In production this page is a template at `/yachts/[slug]`; the canvas shows Sea Breeze 45.

### Left column

1. Breadcrumb: Home / Yachts / Sea Breeze 45 (14 px, current item `navy-900` 600).
2. Main photo 480 px tall, radius 24 px; three thumbnails below (Deck, Cabin, Dining), 140 px tall, radius 16 px, gap 16 px. Clicking a thumbnail swaps the main photo (to build).
3. Eyebrow "MUMBAI HARBOUR · MOTOR YACHT", H1 52 px, description (17 px / 1.7, max 640 px).
4. Spec chips: 45 ft length · Up to 12 guests · AC cabin · Captain included · Life jackets and first-aid kit.
5. Card "What is included" (gold-dot list) and card "Cancellation and payment", padding 30 × 32 px.

### Booking card

1. "Starting from ₹18,000 / hour" (30 px 700) and a `gold-100` "Instant booking" pill.
2. Duration: 4 segmented buttons (2, 3, 4, 6 hours), 46 px tall. Selected is navy fill with white text; default 3 hours.
3. Guests stepper: − and + round 44 px buttons with `aria-label`s, value between them. Range 1 to the yacht's capacity (12); default 6.
4. Date of sailing: native date input; disallow past dates.
5. Add-on checkboxes in 14 px-radius rows: thali ₹650 per guest (on by default), DJ ₹8,000, photographer ₹6,000.
6. Price breakdown: charter, catering, DJ, photographer ("Not added" when off), then Estimated total (22 px 700) and Reserve now (30%) in `ocean-600`.
7. Accent "Reserve with UPI" (full width), WhatsApp button, note "Final price confirmed by our team. GST invoice included."

### Pricing logic

```
charter    = hourlyRate × hours
catering   = cateringOn ? 650 × guests : 0
dj         = djOn ? 8000 : 0
photo      = photoOn ? 6000 : 0
total      = charter + catering + dj + photo
advance    = round(total × 0.30)
```

Format with `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })`. Defaults (3 hours, 6 guests, thali on) give ₹57,900 total and ₹17,370 advance. GST treatment is an open question: the design shows prices as GST-inclusive estimates.

### To build beyond the design

- "Reserve with UPI" opens a booking form (name, phone with +91, email, occasion) and then a payment gateway checkout for the advance.
- WhatsApp buttons prefill a message: `https://wa.me/91XXXXXXXXXX?text=` + yacht, date, hours and guests, URL-encoded.
- "Check availability" on the homepage routes to `/yachts?destination=&date=&guests=` with the fleet filtered by capacity.

## Responsive behaviour and accessibility

The canvas is drawn at 1440 px. Two breakpoints adapt it; test at 360, 768, 1024 and 1440 px.

| Breakpoint | Changes |
| --- | --- |
| ≤ 1000 px | 4- and 3-column grids become 2 columns. Nav links and top-bar right text hide; add a hamburger menu (not drawn) that opens a full-width drawer. Search card becomes 2 × 2. Why Samudra, detail page and footer go to 1 and 2 columns |
| ≤ 640 px | All grids become 1 column. Container padding 20 px. Hero H1 44 px. Search card stacks to 1 column and no longer needs to overlap the hero |

Accessibility requirements:

- Text contrast at least 4.5:1 (3:1 for 24 px and up). The palette passes; keep the hero overlay at 45% or darker so white text passes over a bright photo.
- Real `<button>`, `<a href>`, `<input>` and `<label>` elements; visible focus rings; logical tab order.
- `alt` text on every photo; decorative SVGs `aria-hidden="true"`; icon-only buttons have `aria-label`.
- Duration buttons use `aria-pressed`; the price total sits in an `aria-live="polite"` region.
- Honour `prefers-reduced-motion` for any scroll or entrance animation.

## Assets and content placeholders

Five photos are supplied in the package's `assets/images` folder. Everything else is a placeholder to replace before launch.

| File | Used on | Crop |
| --- | --- | --- |
| `hero-yacht.jpg` | Homepage hero | `object-fit: cover`; mirrored with `scaleX(-1)` so the yacht sits right of the headline |
| `sea-breeze-45.jpg` | Sea Breeze 45 card and detail page | 4:3 cover |
| `saffron-star-60.jpg` | Saffron Star 60 card | 4:3 cover |
| `marina-queen-80.jpg` | Marina Queen 80 card | 4:3 cover |
| `konkan-pearl-38.jpg` | Konkan Pearl 38 card | 4:3 cover, `object-position: center 40%` (portrait source) |

Still placeholders:

- [ ] Destination photos: Gateway of India, North Goa coastline, Fort Kochi harbour (16:10)
- [ ] Detail-page gallery: deck, cabin, dining for each yacht
- [ ] Logo (SVG) and favicon
- [ ] Guest reviews: three verified quotes with name and city
- [ ] Phone, WhatsApp number, email, jetty address, GSTIN
- [ ] Footer pages: cancellation policy, payment options, FAQs, privacy policy, terms

Check the licence of every photo. The hero photo is from Unsplash; confirm the source of the four fleet photos. Export images as WebP or AVIF with JPEG fallback, hero at 2400 px wide and cards at 800 px.

## Recommended tech stack and build notes

Use Next.js (App Router) with TypeScript and Tailwind CSS. It gives static pages for SEO, image optimisation and easy deployment on Vercel or Netlify.

| Concern | Choice |
| --- | --- |
| Framework | Next.js, App Router, TypeScript strict |
| Styling | Tailwind CSS with the tokens from `tokens/tokens.css` mapped into the theme |
| Fonts | `next/font/google`: Playfair Display, Inter |
| Images | `next/image`, files in `public/images` |
| Icons | `lucide-react` |
| Content | Typed data files from `data/*.json` (later a CMS such as Sanity) |
| Forms | React Hook Form + Zod; enquiry sent by email or WhatsApp in phase 1 |
| Payments (phase 2) | Razorpay or Cashfree for UPI, cards and netbanking |
| Deployment | Vercel |

Routes: `/` homepage, `/yachts` fleet list with filters, `/yachts/[slug]` detail and booking, `/packages`, `/contact`, plus policy pages. Add page titles, meta descriptions, Open Graph images and `LocalBusiness` structured data for the Mumbai jetty.

The package contains:

```
samudra-yachts-handoff/
  README.md            How to use this package
  START_PROMPT.md      Paste into Claude Code to begin
  CLAUDE.md            Project rules Claude Code reads automatically
  docs/HANDOFF.md      This spec
  reference/           homepage.html and booking.html, open in a browser
  tokens/              tokens.css and tokens.json
  data/                yachts, packages, add-ons, destinations (JSON)
  assets/images/       hero and fleet photos
```

## Starting prompt for Claude Code

Unzip the package into an empty folder, open Claude Code there, and paste this prompt. It is also saved as `START_PROMPT.md`.

```
You are building the Samudra Yachts website, a private yacht charter site for Indian customers (Mumbai, North Goa, Kochi). Everything you need is in this folder.

Read these first, in order:
1. CLAUDE.md - project rules
2. docs/HANDOFF.md - the full design spec: tokens, components, page sections, pricing logic, responsive and accessibility rules
3. reference/homepage.html and reference/booking.html - the approved design as static HTML. Treat them as the visual source of truth; match spacing, sizes and colours exactly at 1440 px.
4. tokens/tokens.css, data/*.json, assets/images/

Then:
1. Set up Next.js (App Router) with TypeScript strict, Tailwind CSS, ESLint and lucide-react in this folder. Map every token in tokens/tokens.css into the Tailwind theme. Load Playfair Display and Inter with next/font.
2. Copy assets/images into public/images and data/*.json into src/data with TypeScript types.
3. Build the shared components from the spec (Button variants, YachtCard, PackageCard, AddOnCard, DestinationCard, FeatureCard, SectionHeader, Header with a mobile menu, Footer).
4. Build the homepage at / with all sections in the spec's order and anchor ids.
5. Build /yachts/[slug] for every yacht in data/yachts.json, with the gallery and the booking card. Implement the pricing logic exactly as specified, formatted with Intl.NumberFormat('en-IN', INR). Defaults: 3 hours, 6 guests, thali on (Sea Breeze 45 gives Rs 57,900 total and Rs 17,370 advance).
6. Make both pages responsive at 1000 px and 640 px as specified, and meet the accessibility list.
7. Run the dev server, check / and /yachts/sea-breeze-45 at 360, 768 and 1440 px, and compare them with the reference HTML. Fix differences.

Rules:
- Do not invent prices, reviews, contact details or statistics. Keep placeholders such as [Guest name] visible and list them in a TODO.md.
- No payment integration yet: "Reserve with UPI" opens an enquiry form only.
- Work step by step. After step 3, show me the component list and a screenshot before continuing.
```
