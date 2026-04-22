import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Fuel, Gauge, Settings2 } from "lucide-react";

import { featuredInventory, inventory } from "@/data/inventory";
import { InventoryBrowser } from "@/components/cars/inventory-browser";
import { formatNumber, formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Inventory",
  description:
    "Browse the available OTEE AUTOS inventory with filters for price, body type, transmission, fuel type, and more.",
};

export default function InventoryPage() {
  const spotlightCar = featuredInventory[1] ?? inventory[0];

  return (
    <div className="pb-16 pt-6">
      <section className="container-shell">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[34px] border border-[var(--color-line)] bg-white px-7 py-8 shadow-[var(--shadow-soft)] md:px-9 md:py-10">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-accent-strong)]">
              Inventory
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-[var(--color-ink)] md:text-5xl">
              Browse clean, premium vehicles with a dealership presentation that feels serious
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--color-slate)]">
              Explore handpicked vehicles across luxury, SUV, sedan, and affordable categories. The
              inventory is built to make comparisons easy, inquiries fast, and the next step obvious.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Verified quality cars",
                "Transparent pricing",
                "Inspection support",
                "Fast WhatsApp response",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--color-line)] bg-[rgba(94,168,255,0.08)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-ink)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[34px] bg-[#0d1118] p-3 shadow-[0_24px_80px_rgba(10,16,26,0.2)]">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-[26px]">
              <Image
                src={spotlightCar.images[0]}
                alt={`${spotlightCar.brand} ${spotlightCar.model}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,9,16,0.08),rgba(4,9,16,0.74))]" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                <div className="rounded-[24px] border border-white/10 bg-[rgba(8,12,18,0.76)] p-5 text-white backdrop-blur-xl">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/58">
                        Spotlight
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-semibold">
                        {spotlightCar.year} {spotlightCar.brand} {spotlightCar.model}
                      </h2>
                    </div>
                    <p className="text-lg font-semibold">{formatPrice(spotlightCar.price)}</p>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-3 text-xs text-white/72">
                    <div className="rounded-2xl bg-white/6 p-3">
                      <Gauge className="h-4 w-4 text-[var(--color-accent)]" />
                      <p className="mt-2">{formatNumber(spotlightCar.mileage)} km</p>
                    </div>
                    <div className="rounded-2xl bg-white/6 p-3">
                      <Settings2 className="h-4 w-4 text-[var(--color-accent)]" />
                      <p className="mt-2">{spotlightCar.transmission}</p>
                    </div>
                    <div className="rounded-2xl bg-white/6 p-3">
                      <Fuel className="h-4 w-4 text-[var(--color-accent)]" />
                      <p className="mt-2">{spotlightCar.fuelType}</p>
                    </div>
                  </div>

                  <a
                    href={`/inventory/${spotlightCar.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[var(--color-accent)]"
                  >
                    View vehicle
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <InventoryBrowser vehicles={inventory} />
      </section>
    </div>
  );
}
