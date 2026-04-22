import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  priority?: boolean;
  href?: string;
};

export function Logo({ className, priority = false, href = "/" }: LogoProps) {
  const logo = (
    <Image
      src="/logo.png"
      alt="OTEE AUTOS"
      width={549}
      height={454}
      priority={priority}
      className={cn(
        "h-[42px] w-[190px] object-cover object-center md:h-[48px] md:w-[220px]",
        className,
      )}
    />
  );

  if (!href) {
    return logo;
  }

  return (
    <Link href={href} aria-label="OTEE AUTOS home" className="inline-flex items-center">
      {logo}
    </Link>
  );
}
