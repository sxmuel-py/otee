"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { siteConfig } from "@/lib/site";
import { Logo } from "@/components/ui/logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/inventory", label: "Rentals" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const onResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };

    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-white">
      <div className="container-shell px-4 py-4 md:px-5">
        <div className="flex items-center justify-between gap-6">
          <div className="inline-flex rounded-2xl bg-[#0d1420] px-3 py-2 shadow-[0_10px_24px_rgba(13,20,32,0.16)]">
            <Logo priority />
          </div>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "text-[var(--color-accent-strong)]"
                    : "text-[var(--color-ink)]/78 hover:text-[var(--color-ink)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-slate)] hover:text-[var(--color-ink)]"
            >
              <Phone className="h-4 w-4" />
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={siteConfig.whatsappHref}
              className="inline-flex items-center justify-center rounded-xl bg-[var(--color-accent-strong)] px-5 py-3 text-sm font-semibold text-white"
            >
              Book on WhatsApp
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setIsOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-line)] bg-white text-[var(--color-ink)] shadow-[0_8px_24px_rgba(10,16,26,0.08)] lg:hidden"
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
                  <a
                    href={siteConfig.whatsappHref}
                    className="inline-flex items-center justify-center rounded-xl bg-[var(--color-accent-strong)] px-5 py-3 text-sm font-semibold text-white"
                  >
                    Book on WhatsApp
                  </a>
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
