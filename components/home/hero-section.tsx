import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { featuredInventory } from "@/data/inventory";
import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";

export function HeroSection() {
  const leadCar = featuredInventory[2] ?? featuredInventory[0];

  return (
    <section className="relative isolate overflow-hidden bg-[#06090e] text-white">
      <div className="absolute inset-0 z-0">
        <Image
          src={leadCar.images[0]}
          alt={`${leadCar.brand} ${leadCar.model}`}
          fill
          priority
          className="object-cover object-center opacity-72"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,6,10,0.94)_0%,rgba(4,6,10,0.88)_38%,rgba(4,6,10,0.42)_72%,rgba(4,6,10,0.62)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(94,168,255,0.18),transparent_28%)]" />
      </div>

      <div className="container-shell relative z-10 py-14 md:py-18">
        <div className="grid min-h-[560px] items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <FadeIn>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[var(--color-accent)]">
              <ShieldCheck className="h-4 w-4" />
              Welcome to OTEE AUTOS
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
              Drive Premium.
              <br />
              Buy With Confidence.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/74 md:text-lg">
              Quality cars. Trusted deals. A smooth and transparent car buying experience you can
              rely on.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/inventory">Browse Inventory</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Contact Us
              </ButtonLink>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className="relative hidden lg:block">
            <div className="relative ml-auto max-w-[720px]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[10px]">
                <Image
                  src={leadCar.images[0]}
                  alt={`${leadCar.year} ${leadCar.brand} ${leadCar.model}`}
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="50vw"
                />
              </div>
              <div className="absolute bottom-6 left-6 rounded-[18px] border border-white/10 bg-[rgba(9,12,19,0.82)] px-5 py-4 backdrop-blur-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/56">
                  Featured vehicle
                </p>
                <p className="mt-2 font-display text-2xl font-semibold">
                  {leadCar.brand} {leadCar.model}
                </p>
                <a
                  href={`/inventory/${leadCar.slug}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)]"
                >
                  View details
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="absolute right-6 top-6 rounded-[18px] border border-white/10 bg-[rgba(9,12,19,0.72)] px-4 py-3 text-sm font-semibold text-white backdrop-blur-xl">
                Premium delivery-ready stock
              </div>
              <div className="absolute -bottom-8 right-0 rounded-[24px] border border-white/10 bg-[rgba(11,15,22,0.94)] px-6 py-5 shadow-[0_24px_70px_rgba(8,12,18,0.45)]">
                <div>
                  <p className="text-xs uppercase tracking-[0.26em] text-white/56">Fast response</p>
                  <p className="mt-1 text-sm text-white/80">Call, WhatsApp, or book inspection</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
