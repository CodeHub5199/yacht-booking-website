import type { LucideIcon } from "lucide-react";

/** Transparent card on navy: 28px gold line icon, title, text. */
export function FeatureCard({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="rounded-feature border border-border-on-navy p-[26px]">
      <Icon aria-hidden="true" size={28} strokeWidth={1.8} className="inline text-gold-400" />
      <h3 className="mt-[18px] text-[20px] text-white">{title}</h3>
      <p className="mt-2.5 text-small leading-[1.6] text-mist-300">{text}</p>
    </div>
  );
}
