import Image from "next/image";
import Link from "next/link";
import { clinicConfig } from "@/config/clinic";

interface ClinicLogoProps {
  compact?: boolean;
  variant?: "navbar" | "footer";
}

export function ClinicLogo({ compact = false, variant = "navbar" }: ClinicLogoProps) {
  const isFooter = variant === "footer";

  return (
    <Link
      href="/#home"
      aria-label={`${clinicConfig.name} - Home`}
      className={`inline-flex items-center gap-2.5 rounded-xl bg-white shadow-sm transition-transform duration-300 hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ACCE0] ${
        isFooter ? "p-2.5 pr-4" : "border border-[#D8F1F4] px-2.5 py-1 pr-3.5"
      }`}
    >
      {clinicConfig.media.logoImage ? (
        <span
          className={`relative shrink-0 overflow-hidden rounded-lg bg-[#5ACCE0] ${
            isFooter ? "h-12 w-[66px]" : "h-10 w-[56px]"
          }`}
        >
          <Image
            src={clinicConfig.media.logoImage}
            alt={`${clinicConfig.name} Logo`}
            fill
            sizes="76px"
            className="object-cover"
            priority={!isFooter}
          />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0A274E] text-xs font-extrabold tracking-tight text-white"
        >
          AB
        </span>
      )}

      <span className="flex flex-col leading-none">
        <span
          className={`font-bold tracking-tight text-[#0A274E] ${
            compact ? "text-sm" : "text-sm sm:text-[15px]"
          }`}
        >
          AB Dental Hospital
        </span>
        <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.13em] text-[#1F9B96]">
          Bengaluru
        </span>
      </span>
    </Link>
  );
}
