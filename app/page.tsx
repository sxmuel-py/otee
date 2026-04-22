import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  CarFront,
  Check,
  Headphones,
  KeyRound,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Tag,
  Users,
  WalletCards,
} from "lucide-react";

import { featuredInventory } from "@/data/inventory";
import { siteConfig } from "@/lib/site";
import { formatRate } from "@/lib/utils";

const popularCars = featuredInventory.slice(0, 4);

const testimonials = [
  {
    name: "David E.",
    location: "Lagos, Nigeria",
    quote:
      "The booking process was so easy and the car was clean and in perfect condition. I will definitely rent again!",
  },
  {
    name: "Amaka O.",
    location: "Abuja, Nigeria",
    quote:
      "Great customer service and very affordable prices. OTEE AUTOS is now my go-to rental service.",
  },
  {
    name: "Michael B.",
    location: "Port Harcourt, Nigeria",
    quote:
      "I rented a Prado for a weekend trip and everything went smoothly. Highly recommended!",
  },
];

export default function HomePage() {
  const heroCars = [popularCars[1], popularCars[2], popularCars[0]].filter(Boolean);

  return (
    <>
      <section className="overflow-hidden border-b border-[var(--color-line)] bg-[linear-gradient(180deg,#f9fbff_0%,#f4f7fc_100%)]">
        <div className="container-shell grid items-center gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:py-16">
          <div>
            <p className="text-2xl font-medium italic text-[var(--color-accent-strong)] md:text-4xl">
              Car Rentals
            </p>
            <h1 className="mt-4 max-w-xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-[var(--color-ink)] md:text-7xl">
              Rent a Car
              <br />
              With Ease
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-[var(--color-slate)]">
              Reliable cars. Affordable prices. Easy booking. We make car rental simple and
              stress-free.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/inventory"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-accent-strong)] px-6 py-4 text-sm font-semibold text-white"
              >
                <CarFront className="h-4 w-4" />
                View Available Cars
              </Link>
              <a
                href={siteConfig.whatsappHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--color-line)] bg-white px-6 py-4 text-sm font-semibold text-[var(--color-ink)]"
              >
                <MessageCircle className="h-4 w-4" />
                Book on WhatsApp
              </a>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: ShieldCheck,
                  title: "Well Maintained",
                  text: "Clean and safe cars you can trust.",
                },
                {
                  icon: Tag,
                  title: "Affordable Prices",
                  text: "Best rates for daily and weekly rentals.",
                },
                {
                  icon: Headphones,
                  title: "24/7 Support",
                  text: "We're here to help anytime you need us.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-accent-soft)]">
                    <item.icon className="h-5 w-5 text-[var(--color-accent-strong)]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-ink)]">{item.title}</p>
                    <p className="mt-1 text-sm leading-6 text-[var(--color-slate)]">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[420px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.95)_20%,rgba(238,243,251,0.65)_56%,transparent_72%)]" />
            <div className="absolute inset-x-14 top-4 h-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(209,220,239,0.55),transparent_68%)]" />
            {heroCars[0] ? (
              <div className="absolute left-[10%] top-[16%] h-[220px] w-[280px] md:h-[250px] md:w-[320px]">
                <Image
                  src={heroCars[0].images[0]}
                  alt={heroCars[0].model}
                  fill
                  className="object-contain drop-shadow-[0_28px_40px_rgba(0,0,0,0.18)]"
                  sizes="40vw"
                />
              </div>
            ) : null}
            {heroCars[1] ? (
              <div className="absolute right-[7%] top-[8%] h-[260px] w-[330px] md:h-[320px] md:w-[420px]">
                <Image
                  src={heroCars[1].images[0]}
                  alt={heroCars[1].model}
                  fill
                  className="object-contain drop-shadow-[0_34px_46px_rgba(0,0,0,0.22)]"
                  sizes="46vw"
                />
              </div>
            ) : null}
            {heroCars[2] ? (
              <div className="absolute bottom-0 right-[2%] h-[260px] w-[350px] md:h-[320px] md:w-[460px]">
                <Image
                  src={heroCars[2].images[0]}
                  alt={heroCars[2].model}
                  fill
                  className="object-contain drop-shadow-[0_34px_46px_rgba(0,0,0,0.2)]"
                  sizes="50vw"
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-shell grid gap-8 xl:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="font-display text-4xl font-semibold leading-tight text-[var(--color-ink)]">
                Popular
                <br />
                Rental Cars
              </h2>
            </div>
            <div className="mt-6">
              <Link
                href="/inventory"
                className="inline-flex rounded-xl border border-[var(--color-accent-strong)] px-6 py-3 text-sm font-semibold text-[var(--color-accent-strong)]"
              >
                View All Cars
              </Link>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {popularCars.map((car) => (
              <article key={car.id} className="overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white shadow-[var(--shadow-card)]">
                <div className="relative aspect-[4/3] bg-[#eef2f8]">
                  <Image src={car.images[0]} alt={car.model} fill className="object-cover" sizes="25vw" />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
                    {car.brand} {car.model.replace(" F Sport", "").replace(" XSE", "")}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-[var(--color-slate)]">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> {car.seats} Seats
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <WalletCards className="h-3.5 w-3.5" /> {car.transmission}
                    </span>
                  </div>
                  <p className="mt-4 text-2xl font-semibold text-[var(--color-accent-strong)]">
                    {formatRate(car.dailyRate)}
                  </p>
                  <Link
                    href={`/inventory/${car.slug}`}
                    className="mt-4 inline-flex items-center rounded-lg bg-[var(--color-accent-strong)] px-4 py-2 text-sm font-semibold text-white"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="container-shell">
          <div className="text-center">
            <h2 className="font-display text-4xl font-semibold text-[var(--color-ink)]">How It Works</h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[var(--color-accent-strong)]" />
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              {
                icon: CarFront,
                number: "1",
                title: "Choose Your Car",
                text: "Browse our wide range of clean and reliable cars.",
              },
              {
                icon: CalendarDays,
                number: "2",
                title: "Book & Confirm",
                text: "Contact us on WhatsApp or call to confirm availability.",
              },
              {
                icon: KeyRound,
                number: "3",
                title: "Pick Up & Drive",
                text: "Pick up your car or request delivery. Drive and enjoy!",
              },
            ].map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#eef3fd]">
                  <step.icon className="h-9 w-9 text-[var(--color-accent-strong)]" />
                </div>
                <div className="mx-auto mt-4 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent-strong)] text-sm font-semibold text-white">
                  {step.number}
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-[var(--color-ink)]">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[var(--color-slate)]">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(90deg,#102653_0%,#173b7a_100%)] py-10 text-white">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_0.8fr_0.7fr] lg:items-center">
          <div>
            <h2 className="font-display text-4xl font-semibold">Need a Car Today?</h2>
            <p className="mt-3 text-lg text-white/78">Book fast and drive with confidence.</p>
          </div>

          <div className="space-y-3 text-sm text-white/84">
            {["No hidden charges", "Flexible rental periods", "Delivery available", "Easy booking process"].map((item) => (
              <p key={item} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4" />
                {item}
              </p>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={siteConfig.whatsappHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-semibold text-[var(--color-ink)]"
            >
              <MessageCircle className="h-4 w-4" />
              Book on WhatsApp
            </a>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-4 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fb] py-14">
        <div className="container-shell">
          <div className="text-center">
            <h2 className="font-display text-4xl font-semibold text-[var(--color-ink)]">What Our Customers Say</h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[var(--color-accent-strong)]" />
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="rounded-2xl border border-[var(--color-line)] bg-white p-6 shadow-[var(--shadow-card)]">
                <p className="text-sm leading-8 text-[var(--color-slate)]">{testimonial.quote}</p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-sm font-semibold text-[var(--color-accent-strong)]">
                    {testimonial.name.split(" ").map((part) => part[0]).join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-ink)]">{testimonial.name}</p>
                    <p className="text-sm text-[var(--color-slate)]">{testimonial.location}</p>
                    <div className="mt-1 flex gap-1 text-[#f5b301]">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star key={index} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
