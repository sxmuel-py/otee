import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-shell flex min-h-[55vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-accent-strong)]">
        Not found
      </p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[var(--color-ink)]">
        This vehicle or page is no longer available
      </h1>
      <p className="mt-4 max-w-xl text-base leading-8 text-[var(--color-slate)]">
        Head back to the inventory to explore currently available cars from OTEE AUTOS.
      </p>
      <Link
        href="/inventory"
        className="mt-8 rounded-full bg-[var(--color-accent-strong)] px-6 py-3 text-sm font-semibold text-white hover:-translate-y-0.5 hover:bg-[var(--color-accent)]"
      >
        View Rental Cars
      </Link>
    </div>
  );
}
