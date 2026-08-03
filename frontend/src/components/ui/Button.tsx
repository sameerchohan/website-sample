import Link from "next/link";
import { ComponentPropsWithoutRef } from "react";
import clsx from "clsx";

const variants = {
  primary:
    "bg-accent-500 text-white hover:bg-accent-600 focus-visible:outline-accent-600 shadow-sm",
  secondary:
    "bg-primary-600 text-white hover:bg-primary-700 focus-visible:outline-primary-700 shadow-sm",
  outline:
    "bg-white text-primary-600 border-2 border-primary-600 hover:bg-primary-50 focus-visible:outline-primary-600",
  ghost: "bg-transparent text-white border-2 border-white/70 hover:bg-white/10 focus-visible:outline-white",
};

const sizes = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

type ButtonVariant = keyof typeof variants;
type ButtonSize = keyof typeof sizes;

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap";

type LinkButtonProps = {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href">;

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: LinkButtonProps) {
  const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");

  return (
    <Link
      href={href}
      className={clsx(baseClasses, variants[variant], sizes[size], className)}
      {...(isExternal ? { target: href.startsWith("tel:") || href.startsWith("mailto:") ? undefined : "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </Link>
  );
}

type NativeButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
} & ComponentPropsWithoutRef<"button">;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: NativeButtonProps) {
  return (
    <button className={clsx(baseClasses, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
}
