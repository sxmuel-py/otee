import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { siteConfig } from "@/lib/site";
import { SectionHeader } from "@/components/ui/section-header";

export function AboutPreview() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="grid gap-8 rounded-[34px] bg-white p-8 shadow-[var(--shadow-soft)] lg:grid-cols-[1fr_0.9fr] lg:p-10">
          <div>
            <SectionHeader
              eyebrow="About OTEE AUTOS"
              title="A dependable dealership built around clarity, quality, and customer confidence"
              description="OTEE AUTOS exists to help buyers secure quality vehicles without the stress and uncertainty that often comes with car shopping. We believe premium service should feel straightforward, informed, and responsive."
            />
          </div>

          <div className="grid gap-4">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label} className="rounded-[28px] bg-[rgba(16,19,24,0.03)] p-6">
                <p className="font-display text-3xl font-semibold text-[var(--color-ink)]">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-[var(--color-slate)]">{stat.label}</p>
              </div>
            ))}

            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)] hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:text-[var(--color-accent-strong)]"
            >
              Learn More About OTEE AUTOS
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
