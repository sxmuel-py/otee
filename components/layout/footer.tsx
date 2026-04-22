import Link from "next/link";
import { Clock3, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { Logo } from "@/components/ui/logo";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/inventory", label: "Rentals" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/#faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer className="bg-[#171d25] text-white">
      <div className="container-shell py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.9fr_0.9fr_1fr]">
          <div>
            <div className="inline-flex rounded-2xl bg-[#0d1420] px-3 py-2">
              <Logo href="/" />
            </div>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/72">
              OTEE AUTOS offers easy, affordable and reliable car rental services in Lagos and
              across Nigeria.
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
            <h3 className="font-display text-lg font-semibold">Contact Info</h3>
            <div className="mt-4 flex flex-col gap-4 text-sm text-white/72">
              <a href={siteConfig.phoneHref} className="inline-flex items-center gap-3 hover:text-white">
                <Phone className="h-4 w-4" />
                +234 801 234 5678
              </a>
              <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-3 hover:text-white">
                <Mail className="h-4 w-4" />
                info@oteeautos.com
              </a>
              <p className="inline-flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4" />
                123 Allen Avenue, Ikeja, Lagos, Nigeria
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold">Business Hours</h3>
            <div className="mt-4 flex flex-col gap-4 text-sm text-white/72">
              <p className="inline-flex items-center gap-3">
                <Clock3 className="h-4 w-4" />
                Mon - Fri: 8:00 AM - 8:00 PM
              </p>
              <p>Saturday: 9:00 AM - 6:00 PM</p>
              <p>Sunday: 12:00 PM - 5:00 PM</p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold">Newsletter</h3>
            <p className="mt-4 text-sm leading-7 text-white/72">
              Get the latest updates and special offers.
            </p>
            <div className="mt-4 space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="h-11 w-full rounded-lg border border-white/14 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/38"
              />
              <button
                type="button"
                className="inline-flex rounded-lg bg-[var(--color-accent-strong)] px-5 py-3 text-sm font-semibold text-white"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-5 text-sm text-white/56">
          © 2026 OTEE AUTOS. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
