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
            eyebrow="Featured Inventory"
            title="Explore Our Quality Vehicles"
            description="Browse a premium mix of luxury SUVs, executive sedans, and dependable daily drivers selected for condition, presentation, and value."
          />
          <div className="flex flex-wrap gap-2">
            {["All Vehicles", "SUV", "Sedan", "Luxury", "Affordable"].map((tag, index) => (
              <span
                key={tag}
                className={`rounded-full px-4 py-2 text-xs font-semibold ${
                  index === 0
                    ? "bg-[var(--color-accent-strong)] text-white"
                    : "border border-[var(--color-line)] bg-[#f5f7fa] text-[var(--color-slate)]"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredInventory.map((vehicle, index) => (
            <FadeIn key={vehicle.id} delay={index * 0.05}>
              <CarCard vehicle={vehicle} />
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 flex justify-end">
          <ButtonLink href="/inventory" variant="ghost">
            View all inventory
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
