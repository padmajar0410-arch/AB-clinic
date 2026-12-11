import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import type { DoctorProfile } from "@/data/doctors";
import { isPlaceholder } from "@/config/clinic";

interface DoctorCardProps {
  doctor: DoctorProfile;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const isNamePlaceholder = isPlaceholder(doctor.name);
  const ctaLabel = isNamePlaceholder
    ? "Book Consultation with [DOCTOR_NAME]"
    : `Book Consultation with ${doctor.name}`;

  const paragraphs =
    doctor.bioParagraphs.length > 0 ? doctor.bioParagraphs : [doctor.bio];

  return (
    <article className="overflow-hidden rounded-[18px] bg-gradient-to-br from-[#0E325E] via-[#0A274E] to-[#082246] p-6 text-white shadow-[0_14px_38px_rgba(10,39,78,0.16)] transition-transform duration-300 hover:-translate-y-1 sm:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-8">
        {/* Left Portrait Frame (~25-30% width on desktop) with Experience Badge */}
        <div className="mx-auto w-full max-w-[260px] shrink-0 md:mx-0 md:w-[28%] lg:w-[26%]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#5ACCE0]/30 bg-[#1F9B96]/40">
            <Image
              src={doctor.image || "/images/doctors/doctor-placeholder-1.svg"}
              alt={doctor.imageAlt}
              fill
              sizes="(max-width: 768px) 260px, 280px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#082246]/90 via-[#082246]/45 to-transparent"
            />
            <div className="absolute right-3 bottom-3 left-3">
              <span className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#5ACCE0]/40 bg-[#0A274E]/90 px-3 py-2 text-xs font-semibold text-white shadow-md backdrop-blur-xs">
                <Clock3 className="h-3.5 w-3.5 shrink-0 text-[#5ACCE0]" aria-hidden="true" />
                <span>{doctor.experience}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Right Doctor Information (~70-75% width on desktop) */}
        <div className="flex-1 md:w-[72%] lg:w-[74%]">
          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
            {doctor.name}
          </h3>

          <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#5ACCE0] sm:text-[13px]">
            {doctor.specialization}
          </p>

          <div className="mt-4 max-w-2xl space-y-3 text-[15px] leading-relaxed text-[#D8EEF2]">
            {paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6">
            <Link
              href="/#contact"
              className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#5ACCE0] px-6 py-2.5 text-sm font-semibold text-[#082246] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{ctaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
