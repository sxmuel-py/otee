import Image from "next/image";
import { PhoneCall } from "lucide-react";

import { featuredInventory } from "@/data/inventory";
import { siteConfig } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button-link";

export function FinalCta() {
  const leftCar = featuredInventory[0];
  const rightCar = featuredInventory[1] ?? featuredInventory[0];

  return (
    <section className="section-space pt-0">
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-[12px] border border-white/8 bg-[#08101b] px-8 py-12 text-white">
          <div className="absolute inset-y-0 left-0 hidden w-[28%] lg:block">
            <Image src={leftCar.images[0]} alt={leftCar.model} fill className="object-cover opacity-25" sizes="25vw" />
          </div>
          <div className="absolute inset-y-0 right-0 hidden w-[28%] lg:block">
            <Image src={rightCar.images[0]} alt={rightCar.model} fill className="object-cover opacity-25" sizes="25vw" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,16,27,0.94)_0%,rgba(8,16,27,0.86)_22%,rgba(8,16,27,0.72)_50%,rgba(8,16,27,0.86)_78%,rgba(8,16,27,0.94)_100%)]" />
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
              Looking For Your Next Car?
            </h2>
            <p className="mt-3 text-base leading-8 text-white/72">
              Let OTEE AUTOS help you find the perfect match.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/inventory">Browse Inventory</ButtonLink>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/14 bg-transparent px-5 py-3 text-sm font-semibold text-white hover:-translate-y-0.5 hover:bg-white/8"
              >
                <PhoneCall className="h-4 w-4" />
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
