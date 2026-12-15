import { Anchor, PartyPopper, ReceiptIndianRupee, UtensilsCrossed, type LucideIcon } from "lucide-react";

/** Page copy from docs/HANDOFF.md and reference/homepage.html. Edit here, not in components. */

export const navLinks = [
  { label: "Yachts", href: "/#yachts" },
  { label: "Packages", href: "/#packages" },
  { label: "Add-ons", href: "/#add-ons" },
  { label: "Destinations", href: "/#destinations" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Contact", href: "/#contact" },
] as const;

export const hero = {
  eyebrow: "PRIVATE YACHT CHARTER · MUMBAI · GOA · KOCHI",
  title: "Sail the Arabian Sea in pure luxury",
  lead: "Crewed yachts for sunsets, birthdays, weddings and corporate days along the Mumbai and Goa coast. Transparent pricing, instant booking and UPI payments.",
  image: "/images/hero-yacht.jpg",
  imageAlt: "Luxury motor yacht cruising on calm blue water",
};

export const guestRanges = [
  { label: "2 to 4 guests", max: 4 },
  { label: "5 to 10 guests", max: 10 },
  { label: "11 to 20 guests", max: 20 },
  { label: "21 to 30 guests", max: 30 },
];

export const trustItems = [
  { title: "Licensed captains", text: "Experienced, certified skippers and trained crew on every charter." },
  { title: "Free cancellation", text: "Full refund when you cancel up to 72 hours before departure." },
  { title: "UPI, cards and netbanking", text: "Pay 30% to reserve your date and the balance on boarding." },
  { title: "GST invoice", text: "A tax invoice for every booking, ready for your company claims." },
];

export const why: {
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  features: { icon: LucideIcon; title: string; text: string }[];
} = {
  eyebrow: "Why Samudra",
  title: "Calm seas, good food and a crew you can trust",
  text: "Every charter is run by a licensed captain with a trained crew. Safety briefing, life jackets and a first-aid kit are on board before you leave the jetty.",
  cta: "Talk to a yacht expert",
  features: [
    {
      icon: Anchor,
      title: "Licensed captains",
      text: "Experienced skippers who know the Arabian Sea routes, tide windows and monsoon-season limits.",
    },
    {
      icon: UtensilsCrossed,
      title: "Veg and non-veg catering",
      text: "Indian thalis, coastal seafood and continental menus, prepared hygienically at the jetty kitchen.",
    },
    {
      icon: PartyPopper,
      title: "Celebration setups",
      text: "Flower and rangoli decor, a birthday cake, DJ sound system and a photographer, arranged on request.",
    },
    {
      icon: ReceiptIndianRupee,
      title: "Honest pricing",
      text: "Hourly rates and packages shown upfront, with a GST invoice and no surprise jetty charges.",
    },
  ],
};

export const steps = [
  { title: "Choose your yacht", text: "Pick a yacht or package for your destination and group size." },
  { title: "Pick date and add-ons", text: "Check availability live, then add catering, decor or music." },
  { title: "Pay 30% via UPI", text: "Reserve your date securely. Pay the balance on boarding or in advance." },
  { title: "Board and sail", text: "Boarding instructions arrive on WhatsApp, and the captain takes it from there." },
];

/** Placeholders until verified guest reviews are supplied. Listed in TODO.md. */
export const reviews = [
  { quote: "[Verified guest review: birthday cruise, Mumbai]", author: "[Guest name], [City]" },
  { quote: "[Verified guest review: corporate day out, Goa]", author: "[Guest name], [City]" },
  { quote: "[Verified guest review: family sunset sail, Kochi]", author: "[Guest name], [City]" },
];

export const closingCta = {
  title: "Planning a birthday, wedding or corporate day at sea?",
  text: "Tell us the date, the group size and the mood. We will send a custom quote within the hour during business hours.",
};

export const footer = {
  blurb:
    "Private yacht charters along the Arabian Sea coast, with crewed boats, honest pricing and a team that plans every detail.",
  explore: [
    { label: "Yachts", href: "/#yachts" },
    { label: "Packages", href: "/#packages" },
    { label: "Add-ons", href: "/#add-ons" },
    { label: "Destinations", href: "/#destinations" },
  ],
  /** Policy pages are not built yet (see TODO.md). */
  help: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Cancellation policy", href: "#" },
    { label: "Payment options", href: "#" },
    { label: "FAQs", href: "#" },
  ],
  payments: "UPI · Visa · Mastercard · RuPay · Netbanking",
  year: 2026,
};
