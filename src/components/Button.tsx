import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "accent" | "ghost" | "outline" | "whatsapp";
export type ButtonSize = "md" | "nav" | "card" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-navy-900 text-white hover:bg-navy-800",
  accent: "bg-gold-500 text-navy-900 hover:bg-gold-600",
  ghost: "border-[1.5px] border-border-ghost bg-transparent text-white hover:bg-white/10",
  outline: "border-[1.5px] border-navy-900 bg-transparent text-navy-900 hover:bg-navy-900/5",
  whatsapp: "border-[1.5px] border-navy-900 bg-white text-navy-900 hover:bg-cream-50",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-[15px]",
  nav: "px-[22px] py-[13px]",
  card: "px-4 py-[13px]",
  lg: "px-6 py-[17px]",
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type AnchorProps = CommonProps & {
  href: string;
  external?: boolean;
  target?: string;
  rel?: string;
  "aria-label"?: string;
  onClick?: () => void;
};

type NativeProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & { href?: undefined };

export type ButtonProps = AnchorProps | NativeProps;

export function buttonClasses(variant: ButtonVariant, size: ButtonSize, className = "") {
  return [
    "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-pill",
    "box-border font-body text-[15px] whitespace-nowrap leading-none font-semibold no-underline",
    "transition-colors disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  ].join(" ");
}

/** Pill button. Renders a link when `href` is given, otherwise a <button>. */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = buttonClasses(variant, size, className);

  if (props.href !== undefined) {
    const { href, external, ...rest } = props as AnchorProps;
    const isExternal = external ?? /^https?:/.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          target={rest.target ?? "_blank"}
          rel={rest.rel ?? "noopener noreferrer"}
          aria-label={rest["aria-label"]}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={rest["aria-label"]} onClick={rest.onClick}>
        {children}
      </Link>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, size: _s, className: _c, children: _ch, href: _h, type, ...rest } = props as NativeProps;
  return (
    <button type={type ?? "button"} className={classes} {...rest}>
      {children}
    </button>
  );
}
