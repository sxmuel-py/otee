import { BadgeCheck, CircleDollarSign, Handshake, TimerReset } from "lucide-react";

const trustPoints = [
  {
    icon: BadgeCheck,
    title: "Clean Rental Cars",
    text: "Every car is cleaned, checked, and ready for easy pickup.",
  },
  {
    icon: CircleDollarSign,
    title: "Clear Rental Rates",
    text: "Simple daily, weekly, and monthly pricing with no stress.",
  },
  {
    icon: Handshake,
    title: "Easy Booking",
    text: "Fast confirmation through WhatsApp, call, or direct inquiry.",
  },
  {
    icon: TimerReset,
    title: "Simple Access",
    text: "From inquiry to pickup, we keep the process straightforward.",
  },
];

export function TrustStrip() {
  return (
    <section className="bg-white pb-0">
      <div className="container-shell">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {trustPoints.map((item) => (
            <div key={item.title} className="surface-card rounded-[20px] p-5">
              <item.icon className="h-5 w-5 text-[var(--color-accent-strong)]" />
              <h3 className="mt-4 font-display text-lg font-semibold text-[var(--color-ink)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[var(--color-slate)]">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
