import { ClipboardCheck, Headset, Shield, Sparkles } from "lucide-react";

import { ButtonLink } from "@/components/ui/button-link";

const reasons = [
  {
    icon: Sparkles,
    title: "Carefully selected vehicles",
    text: "We focus on condition, history, and overall presentation before a car makes it to our showroom.",
  },
  {
    icon: ClipboardCheck,
    title: "Honest deals",
    text: "Straightforward advice and clear expectations help buyers make confident decisions.",
  },
  {
    icon: Shield,
    title: "Quality assurance",
    text: "Each vehicle goes through a structured review so buyers can inspect with peace of mind.",
  },
  {
    icon: Headset,
    title: "Customer-first support",
    text: "Responsive communication, inspection guidance, and a smoother purchase journey from start to finish.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="section-space bg-[#0a0d12] text-white">
      <div className="container-shell">
        <div className="grid gap-6 xl:grid-cols-[1.1fr_repeat(4,1fr)]">
          <div className="rounded-[10px] border border-white/8 bg-[#0d1118] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-accent)]">
              Why Choose OTEE AUTOS
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight">
              Excellence In Every Deal We Make
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/66">
              We are passionate about cars and committed to providing the best experience possible.
            </p>
            <div className="mt-8">
              <ButtonLink href="/about">Learn More About Us</ButtonLink>
            </div>
          </div>
          {reasons.map((reason) => (
            <div key={reason.title} className="rounded-[10px] border border-white/10 bg-[#0d1118] p-6">
              <div className="inline-flex rounded-2xl border border-white/10 bg-[rgba(94,168,255,0.08)] p-3">
                <reason.icon className="h-5 w-5 text-[var(--color-accent)]" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">
                {reason.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/66">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
