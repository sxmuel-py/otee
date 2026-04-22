import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { featuredInventory } from "@/data/inventory";
import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";

export function HeroSection() {
  const leadCar = featuredInventory[0];

  return (
    <section className="bg-white">
      <div className="container-shell py-12 md:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <FadeIn>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent-strong)]">
              <ShieldCheck className="h-4 w-4" />
              Welcome to OTEE AUTOS
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] md:text-6xl">
              Rent Clean Cars.
              <br />
              Move With Ease.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-[var(--color-slate)] md:text-lg">
              Simple car rentals for daily, weekly, and monthly use. Clean cars, quick response,
              and easy booking through call or WhatsApp.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/inventory">View Rental Cars</ButtonLink>
              <ButtonLink href="/contact" variant="ghost">
                Book Now
              </ButtonLink>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className="relative">
            <div className="surface-card overflow-hidden rounded-[24px] p-3">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[18px]">
                <Image
                  src={leadCar.images[0]}
                  alt={`${leadCar.year} ${leadCar.brand} ${leadCar.model}`}
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 52vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(12,16,22,0.58)_100%)]" />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent-strong)]">
                  Popular rental
                </p>
                <div className="mt-2 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <p className="font-display text-2xl font-semibold text-[var(--color-ink)]">
                    {leadCar.brand} {leadCar.model}
                  </p>
                  <a
                    href={`/inventory/${leadCar.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-strong)]"
                  >
                    Book this car
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
                <p className="mt-3 text-sm leading-7 text-[var(--color-slate)]">
                  Easy daily, weekly, and monthly rental with quick response and simple pickup support.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
