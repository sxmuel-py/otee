"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import type { Vehicle } from "@/data/inventory";
import { CarCard } from "@/components/cars/car-card";

type InventoryBrowserProps = {
  vehicles: Vehicle[];
};

const PAGE_SIZE = 6;

export function InventoryBrowser({ vehicles }: InventoryBrowserProps) {
  const [query, setQuery] = useState("");
  const [bodyType, setBodyType] = useState("All");
  const [brand, setBrand] = useState("All");
  const [fuelType, setFuelType] = useState("All");
  const [transmission, setTransmission] = useState("All");
  const [priceRange, setPriceRange] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filterOptions = useMemo(
    () => ({
      brands: ["All", ...new Set(vehicles.map((vehicle) => vehicle.brand))],
      bodyTypes: ["All", ...new Set(vehicles.map((vehicle) => vehicle.bodyType))],
      fuelTypes: ["All", ...new Set(vehicles.map((vehicle) => vehicle.fuelType))],
      transmissions: ["All", ...new Set(vehicles.map((vehicle) => vehicle.transmission))],
    }),
    [vehicles],
  );

  const filteredVehicles = useMemo(() => {
    const filtered = vehicles
      .filter((vehicle) => {
        const searchText = `${vehicle.brand} ${vehicle.model} ${vehicle.year}`.toLowerCase();
        const matchesQuery = searchText.includes(query.toLowerCase());
        const matchesBody = bodyType === "All" || vehicle.bodyType === bodyType;
        const matchesBrand = brand === "All" || vehicle.brand === brand;
        const matchesFuel = fuelType === "All" || vehicle.fuelType === fuelType;
        const matchesTransmission =
          transmission === "All" || vehicle.transmission === transmission;
        const matchesPrice =
          priceRange === "All" ||
          (priceRange === "Under ₦30M" && vehicle.price < 30000000) ||
          (priceRange === "₦30M - ₦60M" &&
            vehicle.price >= 30000000 &&
            vehicle.price <= 60000000) ||
          (priceRange === "₦60M - ₦90M" &&
            vehicle.price > 60000000 &&
            vehicle.price <= 90000000) ||
          (priceRange === "₦90M+" && vehicle.price > 90000000);

        return (
          matchesQuery &&
          matchesBody &&
          matchesBrand &&
          matchesFuel &&
          matchesTransmission &&
          matchesPrice
        );
      })
      .sort((first, second) => {
        if (sortBy === "Price low to high") return first.price - second.price;
        if (sortBy === "Price high to low") return second.price - first.price;
        return second.year - first.year;
      });

    return filtered;
  }, [vehicles, query, bodyType, brand, fuelType, transmission, priceRange, sortBy]);

  const visibleVehicles = filteredVehicles.slice(0, visibleCount);

  return (
    <div className="section-space pt-10">
      <div className="container-shell">
        <div className="surface-card rounded-[32px] p-4 md:p-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.4fr_repeat(5,minmax(0,1fr))]">
            <label className="relative md:col-span-2 xl:col-span-1">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-slate)]">
                Search
              </span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-slate)]" />
              <input
                value={query}
                onChange={(event) => {
                  setVisibleCount(PAGE_SIZE);
                  setQuery(event.target.value);
                }}
                placeholder="Search by brand, model, or year"
                className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-white pl-11 pr-4 text-sm outline-none focus:border-[var(--color-accent)]"
              />
            </label>
            <FilterSelect label="Body type" value={bodyType} onChange={setBodyType} options={filterOptions.bodyTypes} />
            <FilterSelect label="Brand" value={brand} onChange={setBrand} options={filterOptions.brands} />
            <FilterSelect label="Fuel type" value={fuelType} onChange={setFuelType} options={filterOptions.fuelTypes} />
            <FilterSelect
              label="Transmission"
              value={transmission}
              onChange={setTransmission}
              options={filterOptions.transmissions}
            />
            <FilterSelect
              label="Price range"
              value={priceRange}
              onChange={setPriceRange}
              options={["All", "Under ₦30M", "₦30M - ₦60M", "₦60M - ₦90M", "₦90M+"]}
            />
          </div>

          <div className="mt-5 flex flex-col gap-4 border-t border-[var(--color-line)] pt-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-[var(--color-slate)]">
              Showing <span className="font-semibold text-[var(--color-ink)]">{filteredVehicles.length}</span> vehicle{filteredVehicles.length === 1 ? "" : "s"}
            </p>
            <div className="flex items-center gap-3">
              <span className="text-sm text-[var(--color-slate)]">Sort by</span>
              <FilterSelect
                label="Sort by"
                value={sortBy}
                onChange={setSortBy}
                options={["Newest", "Price low to high", "Price high to low"]}
                compact
              />
            </div>
          </div>
        </div>

        {filteredVehicles.length ? (
          <>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibleVehicles.map((vehicle) => (
                <CarCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>

            {visibleCount < filteredVehicles.length ? (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  className="rounded-full border border-[var(--color-line)] bg-white px-6 py-3 text-sm font-semibold text-[var(--color-ink)] hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:text-[var(--color-accent-strong)]"
                >
                  Load More Vehicles
                </button>
              </div>
            ) : null}
          </>
        ) : (
          <div className="mt-10 rounded-[32px] border border-dashed border-[var(--color-line)] bg-white p-10 text-center">
            <h3 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
              No vehicles match your filters
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[var(--color-slate)]">
              Try a different price range, broader body type, or remove one of the active filters to
              see more available vehicles.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

type FilterSelectProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  compact?: boolean;
};

function FilterSelect({ label, value, onChange, options, compact = false }: FilterSelectProps) {
  return (
    <label className={compact ? "min-w-[210px]" : "w-full"}>
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-slate)]">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-white px-4 text-sm outline-none focus:border-[var(--color-accent)]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
