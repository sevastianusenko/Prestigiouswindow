import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors duration-200 border-2";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "light" | "ghost-dark" | "ghost-light";
  className?: string;
}) {
  // One filled button per screen: "primary" on light sections, "light" on
  // photos and dark blocks. Everything else is an outline.
  const styles = {
    primary: "bg-ink text-white border-ink hover:bg-gold hover:border-gold hover:text-ink",
    light: "bg-white text-ink border-white hover:bg-gold-bright hover:border-gold-bright",
    "ghost-dark": "bg-transparent text-ink border-ink hover:bg-ink hover:text-white",
    "ghost-light": "bg-transparent text-white border-white hover:bg-white hover:text-ink",
  }[variant];

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}
