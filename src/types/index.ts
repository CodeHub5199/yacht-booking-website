/** Types for src/data/*.json. */

export interface Yacht {
  slug: string;
  name: string;
  type: string;
  lengthFt: number;
  maxGuests: number;
  /** INR per hour */
  hourlyRate: number;
  minHours: number;
  /** Short highlight used in the spec line, e.g. "AC cabin" */
  highlight: string;
  /** Slug of a destination in destinations.json */
  destination: string;
  image: string;
  imageAlt: string;
  /** CSS object-position for the card crop, when the source is not landscape */
  imagePosition?: string;
  description: string;
  features: string[];
  included: string[];
}

export interface Package {
  slug: string;
  name: string;
  location: string;
  duration: string;
  maxGuests: number;
  /** INR */
  price: number;
  featured: boolean;
  includes: string[];
}

export type AddOnUnit = "per_guest" | "per_charter";

export interface AddOn {
  id: string;
  name: string;
  /** INR */
  price: number;
  /** True when the price is a starting price ("from") */
  priceFrom?: boolean;
  unit: AddOnUnit;
  note: string;
  /** True when the add-on can be selected in the booking card */
  bookable: boolean;
}

export interface Destination {
  slug: string;
  name: string;
  description: string;
  /** Photo path, or null until the client supplies one */
  image: string | null;
}

export interface SiteInfo {
  brand: string;
  phone: string;
  /** Digits only, with country code, for wa.me links */
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  gstin: string;
  advancePercent: number;
  freeCancellationHours: number;
}
