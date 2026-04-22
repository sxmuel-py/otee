import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Tunde A.",
    title: "Lekki renter",
    quote:
      "Booking was fast, the car was clean, and the pickup process was easy. I liked how straightforward everything felt.",
  },
  {
    name: "Amaka O.",
    title: "Business client",
    quote:
      "I needed a premium SUV for a few days and OTEE AUTOS made it simple. Quick replies, clear rate, and no stress.",
  },
  {
    name: "Femi D.",
    title: "Returning renter",
    quote:
      "What stood out was the ease of access. No long story, just a clean car, smooth booking, and good communication.",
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
              Trusted By Rental Clients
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
