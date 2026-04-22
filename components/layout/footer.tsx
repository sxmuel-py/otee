import Link from "next/link";
import { Clock3, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { Logo } from "@/components/ui/logo";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/inventory", label: "Inventory" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#0a0d12] text-white">
      <div className="container-shell py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <div className="inline-flex">
              <Logo href="/" />
            </div>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/72">
              We deal in quality, fairly priced vehicles and provide a smooth and transparent car
              buying experience.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={siteConfig.socialLinks.facebook} aria-label="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/72 hover:text-white">
                <Facebook className="h-4 w-4" />
              </a>
              <a href={siteConfig.socialLinks.instagram} aria-label="Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/72 hover:text-white">
                <Instagram className="h-4 w-4" />
              </a>
              <a href={siteConfig.whatsappHref} aria-label="WhatsApp" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/72 hover:text-white">
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold">Quick Links</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/72">
              {quickLinks.map((link) => (
                <Link key={link.href} href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold">Inventory</h3>
            <div className="mt-4 flex flex-col gap-4 text-sm text-white/72">
              <Link href="/inventory" className="hover:text-white">All Vehicles</Link>
              <Link href="/inventory" className="hover:text-white">SUVs</Link>
              <Link href="/inventory" className="hover:text-white">Sedans</Link>
              <Link href="/inventory" className="hover:text-white">Luxury Cars</Link>
              <Link href="/inventory" className="hover:text-white">Affordable Cars</Link>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold">Contact Info</h3>
            <div className="mt-4 flex flex-col gap-4 text-sm text-white/72">
              <a href={siteConfig.phoneHref} className="inline-flex items-center gap-3 hover:text-white">
                <Phone className="h-4 w-4" />
                {siteConfig.phoneDisplay}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-3 hover:text-white">
                <Mail className="h-4 w-4" />
                {siteConfig.email}
              </a>
              <p className="inline-flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4" />
                {siteConfig.address}
              </p>
              <p className="inline-flex items-center gap-3">
                <Clock3 className="h-4 w-4" />
                {siteConfig.hours}
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[12px] border border-white/10 bg-[linear-gradient(135deg,#e9eef5,#cfd8e6)] p-4">
            <div className="flex h-[170px] items-center justify-center rounded-[10px] bg-[radial-gradient(circle_at_center,#ffffff_0%,#dbe4f1_100%)] text-center">
              <div>
                <MapPin className="mx-auto h-10 w-10 text-[var(--color-accent-strong)]" />
                <p className="mt-3 text-sm font-semibold text-[var(--color-ink)]">Lekki, Lagos</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-5 text-sm text-white/56">
          © {new Date().getFullYear()} OTEE AUTOS. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
