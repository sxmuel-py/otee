import { BadgeCheck, CircleDollarSign, Handshake, TimerReset } from "lucide-react";

const trustPoints = [
  {
    icon: BadgeCheck,
    title: "Verified Quality Cars",
    text: "Every vehicle is selected for condition, presentation, and buyer confidence.",
  },
  {
    icon: CircleDollarSign,
    title: "Transparent Pricing",
    text: "Clear pricing and honest guidance without unnecessary pressure.",
  },
  {
    icon: Handshake,
    title: "Trusted Service",
    text: "Professional support from inquiry to vehicle handover.",
  },
  {
    icon: TimerReset,
    title: "Smooth Buying Process",
    text: "Fast communication, inspection support, and simple next steps.",
  },
];

export function TrustStrip() {
  return (
    <section className="bg-[#06090e] pb-0">
      <div className="container-shell">
        <div className="grid gap-px overflow-hidden rounded-[10px] border border-white/8 bg-white/8 md:grid-cols-2 xl:grid-cols-4">
          {trustPoints.map((item) => (
            <div key={item.title} className="bg-[#0b0f16] p-5 text-white">
              <item.icon className="h-5 w-5 text-[var(--color-accent)]" />
              <h3 className="mt-4 font-display text-lg font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-white/66">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
