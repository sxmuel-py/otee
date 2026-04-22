import { ClipboardCheck, Headset, Shield, Sparkles } from "lucide-react";

import { ButtonLink } from "@/components/ui/button-link";

const reasons = [
  {
    icon: Sparkles,
    title: "Clean and ready",
    text: "Our rental cars are prepared for smooth daily, weekly, and monthly use.",
  },
  {
    icon: ClipboardCheck,
    title: "Simple pricing",
    text: "Clear rates and easy booking steps make it faster to reserve the right car.",
  },
  {
    icon: Shield,
    title: "Reliable support",
    text: "We answer quickly and help with availability, timing, and pickup arrangements.",
  },
  {
    icon: Headset,
    title: "Easy access",
    text: "From WhatsApp inquiry to pickup, we keep the process simple and stress-free.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="section-space bg-white">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-accent-strong)]">
            Why Choose OTEE AUTOS
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-[var(--color-ink)] md:text-4xl">
            Simple rentals without the usual stress
          </h2>
          <p className="mt-4 text-base leading-8 text-[var(--color-slate)]">
            We keep rentals easy to access, clean, and responsive from first message to pickup.
          </p>
          <div className="mt-6">
            <ButtonLink href="/about" variant="ghost">
              Learn More About Us
            </ButtonLink>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {reasons.map((reason) => (
            <div key={reason.title} className="surface-card rounded-[20px] p-6">
              <div className="inline-flex rounded-2xl bg-[var(--color-accent-soft)] p-3">
                <reason.icon className="h-5 w-5 text-[var(--color-accent-strong)]" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-[var(--color-ink)]">
                {reason.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--color-slate)]">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
