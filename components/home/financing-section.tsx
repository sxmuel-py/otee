import Image from "next/image";
import { Check } from "lucide-react";

import { ButtonLink } from "@/components/ui/button-link";
import { featuredInventory, inventory } from "@/data/inventory";

export function FinancingSection() {
  const leftCar = inventory[7] ?? inventory[0];
  const rightCar = featuredInventory[0] ?? inventory[1];

  return (
    <section id="financing" className="section-space bg-white">
      <div className="container-shell">
        <div className="grid gap-5 lg:grid-cols-[0.9fr_0.8fr_0.9fr]">
          <div className="relative min-h-[280px] overflow-hidden rounded-[14px]">
            <Image src={leftCar.images[0]} alt={leftCar.model} fill className="object-cover" sizes="33vw" />
          </div>
          <div className="rounded-[14px] bg-[#f5f7fa] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-accent-strong)]">
              Flexible Rental Plans
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[var(--color-ink)]">
              Rental Booking Made Simple
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--color-slate)]">
              We offer flexible rental plans to help you move easily for a day, a week, or a full month.
            </p>
            <div className="mt-6 space-y-3">
              {[
                "Daily, weekly, and monthly rates",
                "Quick booking confirmation",
                "Pickup support and simple requirements",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm font-medium text-[var(--color-ink)]">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-accent-soft)]">
                    <Check className="h-3.5 w-3.5 text-[var(--color-accent-strong)]" />
                  </span>
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-8">
              <ButtonLink href="/contact">
                Ask About Booking
              </ButtonLink>
            </div>
          </div>
          <div className="relative min-h-[280px] overflow-hidden rounded-[14px]">
            <Image src={rightCar.images[1] ?? rightCar.images[0]} alt={rightCar.model} fill className="object-cover" sizes="33vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
