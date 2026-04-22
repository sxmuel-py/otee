import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "dark";
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold tracking-wide",
        variant === "primary" &&
          "bg-[var(--color-accent-strong)] text-white shadow-[0_10px_30px_rgba(36,139,255,0.25)] hover:-translate-y-0.5 hover:bg-[var(--color-accent)]",
        variant === "secondary" &&
          "border border-white/20 bg-white/8 text-white hover:-translate-y-0.5 hover:bg-white/14",
        variant === "ghost" &&
          "border border-[var(--color-line)] bg-white text-[var(--color-ink)] hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:text-[var(--color-accent-strong)]",
        variant === "dark" &&
          "border border-[var(--color-line-strong)] bg-[var(--color-panel)] text-white hover:-translate-y-0.5 hover:bg-[var(--color-panel-muted)]",
        className,
      )}
    >
      {children}
    </Link>
  );
}
