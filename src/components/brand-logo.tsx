import Image from "next/image";
import { cn } from "@/lib/utils";
import { business } from "@/data/business";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  return (
    <span className={cn("relative block h-[56px] w-[128px] shrink-0 overflow-hidden rounded-md bg-white min-[360px]:h-[58px] min-[360px]:w-[138px] sm:h-[62px] sm:w-[164px] lg:h-[70px] lg:w-[184px]", className)}>
      <Image
        src={business.logo}
        alt=""
        fill
        sizes="(max-width: 359px) 128px, (max-width: 639px) 138px, (max-width: 1023px) 164px, 184px"
        className="object-cover"
        style={{ objectPosition: "center 48%" }}
        priority={priority}
      />
    </span>
  );
}
