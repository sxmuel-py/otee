import type { Metadata } from "next";
import { Clock3, Mail, MapPinned, MessageCircle, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { inventory } from "@/data/inventory";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact OTEE AUTOS to ask about inventory, book an inspection, request more photos, or discuss financing support.",
};

export default function ContactPage() {
  const vehicleOptions = inventory.map((vehicle) => `${vehicle.year} ${vehicle.brand} ${vehicle.model}`);

  return (
    <div className="pb-16 pt-10">
      <section className="container-shell">
        <div className="overflow-hidden rounded-[34px] dark-panel px-8 py-12 text-white md:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-accent)]">
            Contact OTEE AUTOS
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Make an inquiry, request a viewing, or speak with our team directly
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/74">
            We keep communication quick and clear. Reach out through the form, call us directly, or
            send a WhatsApp message for faster follow-up.
          </p>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm vehicles={vehicleOptions} />

          <div className="grid gap-5">
            <ContactCard icon={Phone} title="Phone" value={siteConfig.phoneDisplay} href={siteConfig.phoneHref} />
            <ContactCard icon={Mail} title="Email" value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
            <ContactCard icon={MapPinned} title="Address" value={siteConfig.address} />
            <ContactCard icon={Clock3} title="Business hours" value={siteConfig.hours} />

            <a
              href={siteConfig.whatsappHref}
              className="inline-flex items-center justify-center gap-2 rounded-[28px] bg-[var(--color-accent-strong)] px-6 py-4 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(36,139,255,0.28)] hover:-translate-y-0.5 hover:bg-[var(--color-accent)]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>

            <div className="overflow-hidden rounded-[30px] border border-[var(--color-line)] bg-white p-3 shadow-[var(--shadow-card)]">
              <div className="flex aspect-[16/10] items-center justify-center rounded-[24px] bg-[linear-gradient(135deg,rgba(16,19,24,0.95),rgba(29,40,57,0.95))] p-8 text-center text-white">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
                    Map placeholder
                  </p>
                  <p className="mt-4 text-base leading-8 text-white/74">
                    Replace this section with an embedded Google Map or a custom map component when
                    the live business location is finalized.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactCard({
  icon: Icon,
  title,
  value,
  href,
}: {
  icon: typeof Phone;
  title: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="surface-card rounded-[28px] p-6">
      <div className="inline-flex rounded-2xl bg-[var(--color-accent-soft)] p-3">
        <Icon className="h-5 w-5 text-[var(--color-accent-strong)]" />
      </div>
      <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-slate)]">
        {title}
      </p>
      <p className="mt-2 text-base font-semibold text-[var(--color-ink)]">{value}</p>
    </div>
  );

  if (!href) return content;

  return (
    <a href={href} className="block hover:-translate-y-0.5">
      {content}
    </a>
  );
}
