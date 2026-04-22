import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarRange, Fuel, Gauge, MapPin, Settings2, ShieldCheck, Users } from "lucide-react";

import { CarCard } from "@/components/cars/car-card";
import { ButtonLink } from "@/components/ui/button-link";
import { getSimilarVehicles, getVehicleBySlug, inventory } from "@/data/inventory";
import { siteConfig } from "@/lib/site";
import { formatNumber, formatRate } from "@/lib/utils";

type VehicleDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return inventory.map((vehicle) => ({ slug: vehicle.slug }));
}

export async function generateMetadata({
  params,
}: VehicleDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);

  if (!vehicle) {
    return {
      title: "Vehicle not found",
    };
  }

  const title = `${vehicle.year} ${vehicle.brand} ${vehicle.model}`;
  const description = `${title} available for rental at OTEE AUTOS in ${vehicle.location}. ${vehicle.shortDescription}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: vehicle.images[0] }],
    },
  };
}

export default async function VehicleDetailPage({ params }: VehicleDetailPageProps) {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);

  if (!vehicle) {
    notFound();
  }

  const similarVehicles = getSimilarVehicles(vehicle);

  return (
    <div className="pb-16 pt-10">
      <section className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="grid gap-4 md:grid-cols-[1.25fr_0.75fr]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[30px]">
                <Image
                  src={vehicle.images[0]}
                  alt={`${vehicle.year} ${vehicle.brand} ${vehicle.model}`}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1">
                {vehicle.images.slice(1, 4).map((image, index) => (
                  <div key={image} className="relative aspect-[4/3] overflow-hidden rounded-[26px]">
                    <Image
                      src={image}
                      alt={`${vehicle.brand} ${vehicle.model} view ${index + 2}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 30vw"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-[32px] bg-white p-6 shadow-[var(--shadow-soft)] md:p-8">
              <div className="flex flex-col gap-4 border-b border-[var(--color-line)] pb-6 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-accent-strong)]">
                    {vehicle.bodyType} Rental
                  </p>
                  <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
                    {vehicle.year} {vehicle.brand} {vehicle.model}
                  </h1>
                  <p className="mt-3 flex items-center gap-2 text-sm text-[var(--color-slate)]">
                    <MapPin className="h-4 w-4 text-[var(--color-accent-strong)]" />
                    {vehicle.location}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-semibold text-[var(--color-ink)]">{formatRate(vehicle.dailyRate)}</p>
                  <p className="mt-1 text-sm text-[var(--color-slate)]">
                    {formatRate(vehicle.weeklyRate, "week")} • {formatRate(vehicle.monthlyRate, "month")}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <SpecItem icon={Gauge} label="Mileage" value={`${formatNumber(vehicle.mileage)} km`} />
                <SpecItem icon={Settings2} label="Transmission" value={vehicle.transmission} />
                <SpecItem icon={Fuel} label="Fuel type" value={vehicle.fuelType} />
                <SpecItem icon={ShieldCheck} label="Condition" value={vehicle.condition} />
                <SpecItem icon={CalendarRange} label="Year" value={vehicle.year.toString()} />
                <SpecItem icon={Users} label="Seats" value={`${vehicle.seats} people`} />
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
                    Rental overview
                  </h2>
                  <p className="mt-4 text-sm leading-8 text-[var(--color-slate)]">
                    {vehicle.longDescription}
                  </p>
                  <p className="mt-4 text-sm leading-8 text-[var(--color-slate)]">
                    Exterior finish: {vehicle.color}. This car is available from our {vehicle.location}
                    location and can be booked for daily, weekly, or monthly use.
                  </p>
                </div>

                <div className="rounded-[28px] bg-[rgba(16,19,24,0.03)] p-6">
                  <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                    Why renters choose this car
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--color-slate)]">
                    <li>Clean and easy for day-to-day movement or executive use.</li>
                    <li>Simple rate options for daily, weekly, or monthly booking.</li>
                    <li>Fast support for reservation, pickup planning, and availability checks.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-[32px] dark-panel p-6 text-white shadow-[0_28px_90px_rgba(5,10,18,0.22)]">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-accent)]">
                Quick booking
              </p>
              <h2 className="mt-4 font-display text-2xl font-semibold">
                Want to rent this {vehicle.brand} {vehicle.model}?
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/72">
                Contact OTEE AUTOS for availability, booking details, pickup arrangements, and rental terms.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center justify-center rounded-full bg-[var(--color-accent-strong)] px-5 py-3 text-sm font-semibold text-white hover:-translate-y-0.5 hover:bg-[var(--color-accent)]"
                >
                  Call To Book
                </a>
                <a
                  href={`${siteConfig.whatsappHref}%20Rental%3A%20${encodeURIComponent(`${vehicle.year} ${vehicle.brand} ${vehicle.model}`)}`}
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/8 px-5 py-3 text-sm font-semibold text-white hover:-translate-y-0.5 hover:bg-white/12"
                >
                  WhatsApp Booking
                </a>
                <ButtonLink href="/contact" variant="secondary" className="w-full">
                  Reserve This Car
                </ButtonLink>
              </div>

              <div className="mt-6 rounded-[24px] border border-white/10 bg-white/6 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/56">
                  Contact details
                </p>
                <div className="mt-4 space-y-3 text-sm text-white/74">
                  <p>{siteConfig.phoneDisplay}</p>
                  <p>{siteConfig.email}</p>
                  <p>{siteConfig.address}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-accent-strong)]">
                Similar rentals
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)]">
                You may also want these rentals
              </h2>
            </div>
            <Link
              href="/inventory"
              className="hidden rounded-full border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent-strong)] md:inline-flex"
            >
              Back to Inventory
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {similarVehicles.map((car) => (
              <CarCard key={car.id} vehicle={car} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function SpecItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Gauge;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[24px] border border-[var(--color-line)] bg-white p-4">
      <Icon className="h-4 w-4 text-[var(--color-accent-strong)]" />
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-slate)]">
        {label}
      </p>
      <p className="mt-2 text-sm font-semibold text-[var(--color-ink)]">{value}</p>
    </div>
  );
}
