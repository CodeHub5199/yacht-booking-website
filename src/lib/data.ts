import addOnsJson from "@/data/addons.json";
import destinationsJson from "@/data/destinations.json";
import packagesJson from "@/data/packages.json";
import siteJson from "@/data/site.json";
import yachtsJson from "@/data/yachts.json";
import type { AddOn, Destination, Package, SiteInfo, Yacht } from "@/types";

export const site: SiteInfo = siteJson;
export const yachts: Yacht[] = yachtsJson;
export const packages: Package[] = packagesJson;
export const addOns: AddOn[] = addOnsJson as AddOn[];
export const destinations: Destination[] = destinationsJson;

export function getYacht(slug: string): Yacht | undefined {
  return yachts.find((y) => y.slug === slug);
}

export function getDestination(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getAddOn(id: string): AddOn {
  const addOn = addOns.find((a) => a.id === id);
  if (!addOn) throw new Error(`Unknown add-on: ${id}`);
  return addOn;
}
