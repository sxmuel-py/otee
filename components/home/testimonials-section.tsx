import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Tunde A.",
    title: "Lekki buyer",
    quote:
      "The experience felt organized from the first call. The car matched the description, pricing was clear, and the inspection process was handled professionally.",
  },
  {
    name: "Amaka O.",
    title: "Business owner",
    quote:
      "I wanted a premium SUV without the usual stress. OTEE AUTOS made the shortlist easy, answered every question, and stayed responsive all through delivery.",
  },
  {
    name: "Femi D.",
    title: "Returning client",
    quote:
      "What stood out was the quality of communication. No pressure, no confusion, just a clean process and a vehicle I felt good about buying.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="section-space bg-[#0a0d12] text-white">
      <div className="container-shell">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1fr_1fr_1fr]">
          <div className="rounded-[10px] border border-white/8 bg-[#0d1118] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-accent)]">
              What Our Clients Say
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight">
              Trusted By Hundreds Of Clients
            </h2>
            <a href="/contact" className="mt-10 inline-flex text-sm font-semibold text-[var(--color-accent)]">
              View all testimonials
            </a>
          </div>
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="rounded-[10px] border border-white/10 bg-[#0d1118] p-6">
              <div className="inline-flex rounded-2xl bg-[rgba(94,168,255,0.08)] p-3">
                <Quote className="h-5 w-5 text-[var(--color-accent)]" />
              </div>
              <p className="mt-5 text-sm leading-8 text-white/72">{testimonial.quote}</p>
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="font-display text-lg font-semibold">{testimonial.name}</p>
                <p className="text-sm text-white/56">{testimonial.title}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
