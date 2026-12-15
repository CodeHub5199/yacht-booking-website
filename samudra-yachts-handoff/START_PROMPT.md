# Starting prompt for Claude Code

Open Claude Code in this folder and paste everything between the lines below.

---

You are building the Samudra Yachts website, a private yacht charter site for Indian customers (Mumbai, North Goa, Kochi). Everything you need is in this folder.

Read these first, in order:
1. CLAUDE.md - project rules
2. docs/HANDOFF.md - the full design spec: tokens, components, page sections, pricing logic, responsive and accessibility rules
3. reference/homepage.html and reference/booking.html - the approved design as static HTML. Treat them as the visual source of truth and match spacing, sizes and colours exactly at 1440 px. Open them in a browser or read the source.
4. tokens/tokens.css, data/*.json and assets/images/

Then:
1. Set up Next.js (App Router) with TypeScript strict, Tailwind CSS, ESLint and lucide-react in this folder. Keep the handoff files where they are. Map every token in tokens/tokens.css into the Tailwind theme. Load Playfair Display and Inter with next/font.
2. Copy assets/images into public/images and data/*.json into src/data, with TypeScript types for each file.
3. Build the shared components from the spec: Button (primary, accent, ghost, outline, whatsapp), YachtCard, PackageCard, AddOnCard, DestinationCard, FeatureCard, SectionHeader, Header with a mobile menu, and Footer.
4. Build the homepage at / with all sections in the spec's order and anchor ids.
5. Build /yachts/[slug] for every yacht in data/yachts.json, with the gallery and the booking card. Implement the pricing logic exactly as specified, formatted with Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }). Check: Sea Breeze 45 with the defaults (3 hours, 6 guests, thali on) shows Rs 57,900 total and Rs 17,370 advance.
6. Make both pages responsive at the 1000 px and 640 px breakpoints, and meet every item in the accessibility list.
7. Run the dev server, check / and /yachts/sea-breeze-45 at 360, 768 and 1440 px, and compare them with the reference HTML. Fix any differences.

Rules:
- Do not invent prices, reviews, contact details or statistics. Use data/*.json as given, keep placeholders such as [Guest name] visible, and list every placeholder in TODO.md.
- No payment integration yet: "Reserve with UPI" opens an enquiry form only.
- Work step by step. After step 3, show me the component list and a screenshot before continuing.
