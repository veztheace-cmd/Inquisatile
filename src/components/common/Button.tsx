import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type VariantClasses = Record<ButtonVariant, string>;
type SizeClasses = Record<ButtonSize, string>;

const variantClasses: VariantClasses = {
  primary: "bg-charcoal text-ivory hover:bg-sage",
  secondary:
    "bg-transparent text-charcoal border border-charcoal/20 hover:border-sage hover:text-sage",
  ghost: "bg-transparent text-charcoal hover:text-sage",
};

const sizeClasses: SizeClasses = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const baseClasses =
  "focus-ring inline-flex items-center justify-center gap-2 rounded-full font-heading font-semibold tracking-wide transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

function classesFor(variant: ButtonVariant, size: ButtonSize, className: string) {
  return [baseClasses, variantClasses[variant], sizeClasses[size], className]
    .filter(Boolean)
    .join(" ");
}

type ButtonAsButton = {
  as?: "button";
} & ComponentPropsWithoutRef<"button">;

type ButtonAsLink = {
  as: "link";
  href: string;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href">;

type ButtonProps = (ButtonAsButton | ButtonAsLink) & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
};

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const cls = classesFor(variant, size, className);

  if ("as" in rest && rest.as === "link") {
    const { as: _as, href, ...linkProps } = rest;
    return (
      <Link href={href} className={cls} {...linkProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as ComponentPropsWithoutRef<"button">;
  return (
    <button type={buttonProps.type ?? "button"} className={cls} {...buttonProps}>
      {children}
    </button>
  );
}
