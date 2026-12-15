# Samudra Yachts website: project rules

## What this is
A private yacht charter website for Indian customers (Mumbai Harbour, North Goa, Kochi). Phase 1 is a marketing site with a yacht detail and booking-enquiry page. The full spec is in samudra-yachts-handoff/docs/HANDOFF.md, and the approved visuals are in samudra-yachts-handoff/reference/*.html.

## Stack
- Next.js (App Router), TypeScript strict, Tailwind CSS, lucide-react icons
- Fonts: Playfair Display (headings, 600/700) and Inter (body, 400-700) through next/font/google
- Images through next/image from public/images
- Content from src/data/*.json (copied from data/), typed. No content hard-coded in components.

## Design rules
- Use only the tokens in samudra-yachts-handoff/tokens/tokens.css (mapped into the Tailwind theme). No new colours, fonts or radii.
- Match samudra-yachts-handoff/reference/homepage.html and samudra-yachts-handoff/reference/booking.html at 1440 px. Breakpoints are 1000 px and 640 px.
- All buttons are pills (radius 999 px) with a minimum 44 px touch target.
- No emoji, no gradient washes, no stock "AI" decoration. Icons are lucide line icons.

## India-specific rules
- Currency: INR, always formatted with Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }), which gives Rs 1,23,456 grouping with the rupee symbol.
- Phone numbers use +91. WhatsApp links use https://wa.me/<number>?text=<prefilled, URL-encoded>.
- Payment copy mentions UPI, cards, RuPay and netbanking. GST invoice on every booking.

## Accessibility
- Semantic elements: button, a href, label + input. Visible focus rings (3 px gold-400 outline, 2 px offset).
- alt text on every photo, aria-hidden on decorative SVG, aria-label on icon-only buttons.
- Duration buttons use aria-pressed. The price total is in an aria-live="polite" region.
- Text contrast at least 4.5:1.

## Content honesty
- Never invent reviews, ratings, statistics, prices or contact details. Placeholders stay visible in square brackets and are tracked in TODO.md.

## Commands
- npm run dev / npm run build / npm run lint. Run lint and build before saying a task is done.
