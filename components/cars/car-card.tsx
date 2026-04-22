import Image from "next/image";
import Link from "next/link";
import { Fuel, Gauge, Settings2, Users } from "lucide-react";

import type { Vehicle } from "@/data/inventory";
import { formatNumber, formatRate } from "@/lib/utils";

type CarCardProps = {
  vehicle: Vehicle;
};

export function CarCard({ vehicle }: CarCardProps) {
  return (
    <article className="group surface-card overflow-hidden rounded-[28px]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={vehicle.images[0]}
          alt={`${vehicle.year} ${vehicle.brand} ${vehicle.model}`}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute left-4 top-4 rounded-full bg-[rgba(12,16,22,0.76)] px-3 py-1 text-xs font-semibold tracking-[0.22em] text-white uppercase">
          {vehicle.bodyType}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
              {vehicle.brand} {vehicle.model}
            </h3>
            <p className="mt-1 text-sm text-[var(--color-slate)]">{vehicle.year}</p>
          </div>
          <p className="text-right text-lg font-semibold text-[var(--color-ink)]">{formatRate(vehicle.dailyRate)}</p>
        </div>

        <p className="mt-4 text-sm leading-7 text-[var(--color-slate)]">{vehicle.shortDescription}</p>

        <div className="mt-5 grid grid-cols-4 gap-3 rounded-2xl bg-[rgba(16,19,24,0.04)] p-3 text-xs text-[var(--color-slate)]">
          <div className="flex flex-col gap-1">
            <Gauge className="h-4 w-4 text-[var(--color-accent-strong)]" />
            <span>{formatNumber(vehicle.mileage)} km</span>
          </div>
          <div className="flex flex-col gap-1">
            <Settings2 className="h-4 w-4 text-[var(--color-accent-strong)]" />
            <span>{vehicle.transmission}</span>
          </div>
          <div className="flex flex-col gap-1">
            <Fuel className="h-4 w-4 text-[var(--color-accent-strong)]" />
            <span>{vehicle.fuelType}</span>
          </div>
          <div className="flex flex-col gap-1">
            <Users className="h-4 w-4 text-[var(--color-accent-strong)]" />
            <span>{vehicle.seats} seats</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-2xl border border-[var(--color-line)] bg-white px-4 py-3 text-xs text-[var(--color-slate)]">
          <span>Weekly: {formatRate(vehicle.weeklyRate, "week")}</span>
          <span>Monthly: {formatRate(vehicle.monthlyRate, "month")}</span>
        </div>

        <Link
          href={`/inventory/${vehicle.slug}`}
          className="mt-5 inline-flex rounded-full border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)] hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:text-[var(--color-accent-strong)]"
        >
          Book Now
        </Link>
      </div>
    </article>
  );
}
