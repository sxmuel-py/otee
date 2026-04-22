"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button-link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/inventory", label: "Inventory" },
  { href: "/about", label: "About" },
  { href: "/#financing", label: "Financing" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);

    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };

    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, [isOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 backdrop-blur-2xl",
        isHome && !isScrolled
          ? "border-b border-white/8 bg-[rgba(6,9,14,0.45)]"
          : "border-b border-black/4 bg-[rgba(244,246,248,0.92)]",
      )}
    >
      <div
        className="container-shell px-4 py-4 md:px-5"
      >
        <div className="flex items-center justify-between gap-6">
          <Logo priority />

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  isHome && !isScrolled
                    ? "text-white/78 hover:text-white"
                    : "text-[var(--color-ink)]/78 hover:text-[var(--color-ink)]",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={siteConfig.phoneHref}
              className={cn(
                "inline-flex items-center gap-2 text-sm font-medium",
                isHome && !isScrolled
                  ? "text-white/72 hover:text-white"
                  : "text-[var(--color-slate)] hover:text-[var(--color-ink)]",
              )}
            >
              <Phone className="h-4 w-4" />
              {siteConfig.phoneDisplay}
            </a>
            <ButtonLink href="/inventory" variant={isHome && !isScrolled ? "primary" : "dark"}>
              Browse Cars
            </ButtonLink>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setIsOpen((value) => !value)}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden",
              isHome && !isScrolled
                ? "border border-white/10 bg-white/8 text-white"
                : "border border-[var(--color-line)] bg-white text-[var(--color-ink)] shadow-[0_8px_24px_rgba(10,16,26,0.08)]",
            )}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="mt-4 rounded-[26px] border border-[var(--color-line)] bg-white p-5 shadow-[0_16px_40px_rgba(10,16,26,0.1)]">
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-base font-medium text-[var(--color-ink)]/78 hover:text-[var(--color-ink)]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <div className="mt-5 flex flex-col gap-3">
                  <ButtonLink href="/inventory" variant="dark" className="w-full text-center">
                    Browse Cars
                  </ButtonLink>
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center justify-center rounded-full border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)]"
                  >
                    Call {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
