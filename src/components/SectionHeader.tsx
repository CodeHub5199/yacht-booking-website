import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** "center" for Packages and How it works; "split" puts `aside` on the right */
  align?: "left" | "center" | "split";
  tone?: "light" | "dark";
  /** H2 size: 46px default, 40px for Add-ons and Reviews, 42px for the closing CTA */
  size?: "lg" | "md";
  /** Right-hand content in the "split" layout (button or note) */
  aside?: ReactNode;
  titleClassName?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  size = "lg",
  aside,
  titleClassName = "",
  className = "",
}: SectionHeaderProps) {
  const dark = tone === "dark";
  const text = (
    <div>
      <div
        className={`text-caption font-semibold tracking-eyebrow uppercase ${dark ? "text-gold-400" : "text-ocean-600"}`}
      >
        {eyebrow}
      </div>
      <h2
        className={`mt-3.5 ${size === "lg" ? "text-h2" : "text-h2-sm"} ${dark ? "text-white" : "text-navy-900"} ${titleClassName}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-[18px] text-[17px] leading-[1.6] ${dark ? "text-mist-200" : "text-ink-600"}`}>
          {description}
        </p>
      )}
    </div>
  );

  if (align === "split") {
    return (
      <div className={`flex flex-wrap items-end justify-between gap-8 ${className}`}>
        {text}
        {aside}
      </div>
    );
  }
  if (align === "center") {
    return <div className={`mx-auto max-w-[680px] text-center ${className}`}>{text}</div>;
  }
  return <div className={className}>{text}</div>;
}
