import Link from "next/link";
import { ComponentPropsWithoutRef } from "react";
import clsx from "clsx";

const variants = {
  primary:
    "bg-accent-500 text-white hover:bg-accent-600 focus-visible:outline-accent-600 shadow-md shadow-accent-600/20 hover:shadow-lg hover:shadow-accent-600/25",
  secondary:
    "bg-primary-600 text-white hover:bg-primary-700 focus-visible:outline-primary-700 shadow-md shadow-primary-900/15 hover:shadow-lg hover:shadow-primary-900/20",
  outline:
    "bg-white text-primary-700 border border-slate-300 hover:border-primary-400 hover:bg-primary-50 focus-visible:outline-primary-600 shadow-sm",
  ghost: "bg-white/10 text-white border border-white/40 hover:bg-white/15 hover:border-white/60 focus-visible:outline-white backdrop-blur-sm",
};

const sizes = {
  sm: "px-4 py-2 text-sm rounded-lg",
  md: "px-6 py-3 text-sm rounded-lg",
  lg: "px-8 py-4 text-base rounded-xl",
};

type ButtonVariant = keyof typeof variants;
type ButtonSize = keyof typeof sizes;

const baseClasses =
  "inline-flex items-center justify-center gap-2 font-semibold tracking-tight transition-all duration-150 hover:-translate-y-px active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap";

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
