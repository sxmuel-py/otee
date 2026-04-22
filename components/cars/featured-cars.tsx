import { featuredInventory } from "@/data/inventory";
import { CarCard } from "@/components/cars/car-card";
import { SectionHeader } from "@/components/ui/section-header";
import { ButtonLink } from "@/components/ui/button-link";
import { FadeIn } from "@/components/ui/fade-in";

export function FeaturedCars() {
  return (
    <section className="section-space bg-white">
      <div className="container-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Available Rentals"
            title="Choose a rental car that fits your movement"
            description="From affordable daily rides to premium SUVs and executive sedans, OTEE AUTOS keeps booking simple and access easy."
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredInventory.map((vehicle, index) => (
            <FadeIn key={vehicle.id} delay={index * 0.05}>
              <CarCard vehicle={vehicle} />
            </FadeIn>
          ))}
        </div>

        <div className="mt-8 flex justify-start">
          <ButtonLink href="/inventory" variant="ghost">
            View all rentals
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
