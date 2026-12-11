import Link from "next/link";
import type { TreatmentItem } from "@/data/treatments";
import { TreatmentVectorIcon } from "./TreatmentIcons";

interface TreatmentCardProps {
  treatment: TreatmentItem;
}

export function TreatmentCard({ treatment }: TreatmentCardProps) {
  return (
    <Link
      href={`/treatments/${treatment.slug}`}
      className="group flex h-full flex-col items-center justify-center rounded-2xl border border-[#D8F1F4] bg-white px-5 py-7 text-center shadow-[0_6px_22px_rgba(10,39,78,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#5ACCE0] hover:shadow-[0_14px_32px_rgba(10,39,78,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F9B96]"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#ECF8FA] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#D8F1F4]">
        <TreatmentVectorIcon icon={treatment.iconKey} />
      </div>

      <h3 className="mt-4 text-[15.5px] font-bold leading-snug text-[#0A274E] transition-colors duration-300 group-hover:text-[#1F9B96] sm:text-[16px]">
        {treatment.title}
      </h3>
    </Link>
  );
}
