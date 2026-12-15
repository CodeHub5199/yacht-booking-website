import { formatINR } from "@/lib/format";
import type { AddOn } from "@/types";

export function AddOnCard({ addOn }: { addOn: AddOn }) {
  return (
    <div className="flex items-center justify-between gap-4 overflow-hidden rounded-card border border-sand-200 bg-white px-[26px] py-6">
      <div>
        <h3 className="text-[18px] text-navy-900">{addOn.name}</h3>
        <p className="mt-1.5 text-small text-ink-600">{addOn.note}</p>
      </div>
      <div className="text-[18px] font-bold whitespace-nowrap text-ocean-600">
        {addOn.priceFrom && "from "}
        {formatINR(addOn.price)}
      </div>
    </div>
  );
}
