import type { Metadata } from "next";
import { BadgeCheck, HeartHandshake, Shield, Sparkles } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { SectionHeader } from "@/components/ui/section-header";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about OTEE AUTOS, our commitment to quality vehicles, customer confidence, and a premium dealership experience.",
};

export default function AboutPage() {
  return (
    <>
      <section className="container-shell pt-10">
        <div className="grid gap-8 overflow-hidden rounded-[34px] dark-panel px-8 py-12 text-white md:px-10 lg:grid-cols-[1fr_0.75fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-accent)]">
              About OTEE AUTOS
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight md:text-5xl">
              A premium dealership experience built around trust, clarity, and quality vehicles
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/74">
              OTEE AUTOS was built for buyers who want more confidence in the process. We combine
              carefully selected vehicles, honest communication, and responsive support to help
              clients move from browsing to ownership without unnecessary stress.
            </p>
          </div>

          <div className="grid gap-4">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label} className="rounded-[26px] border border-white/10 bg-white/6 p-5">
                <p className="font-display text-3xl font-semibold">{stat.value}</p>
                <p className="mt-2 text-sm text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Our story"
            title="Helping clients find quality cars without the confusion"
            description="From first inquiry to inspection and handover, our approach is centered on confidence. We believe premium service means clear information, clean presentation, and support that actually helps buyers make the right decision."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: BadgeCheck,
                title: "Quality-first sourcing",
                text: "We focus on vehicles that offer strong condition, strong presentation, and real buyer appeal.",
              },
              {
                icon: HeartHandshake,
                title: "Client trust matters",
                text: "Good business starts with honest guidance and a buying experience that feels calm and professional.",
              },
              {
                icon: Shield,
                title: "Confidence through process",
                text: "We support inspections, answer questions quickly, and help buyers move forward with clarity.",
              },
            ].map((item) => (
              <div key={item.title} className="surface-card rounded-[28px] p-6">
                <div className="inline-flex rounded-2xl bg-[var(--color-accent-soft)] p-3">
                  <item.icon className="h-5 w-5 text-[var(--color-accent-strong)]" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold text-[var(--color-ink)]">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--color-slate)]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-shell">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="surface-card rounded-[30px] p-7">
              <div className="inline-flex rounded-2xl bg-[var(--color-accent-soft)] p-3">
                <Sparkles className="h-5 w-5 text-[var(--color-accent-strong)]" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-semibold text-[var(--color-ink)]">
                Mission
              </h2>
              <p className="mt-3 text-sm leading-8 text-[var(--color-slate)]">
                To help clients secure quality vehicles through a dealership experience that feels
                polished, dependable, and transparent from start to finish.
              </p>
            </div>

            <div className="surface-card rounded-[30px] p-7">
              <div className="inline-flex rounded-2xl bg-[var(--color-accent-soft)] p-3">
                <Shield className="h-5 w-5 text-[var(--color-accent-strong)]" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-semibold text-[var(--color-ink)]">
                Values
              </h2>
              <p className="mt-3 text-sm leading-8 text-[var(--color-slate)]">
                Quality, clarity, responsiveness, and customer confidence. Those values shape how we
                select vehicles, communicate with buyers, and represent the OTEE AUTOS name.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
