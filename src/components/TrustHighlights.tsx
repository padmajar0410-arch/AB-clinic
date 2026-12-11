import { Award, Cpu, HeartHandshake, UserCheck } from "lucide-react";
import { MotionReveal } from "./MotionReveal";

const trustItems = [
  {
    id: "experienced-professionals",
    label: "Experienced Dental Professionals",
    icon: Award,
  },
  {
    id: "advanced-technology",
    label: "Advanced Dental Technology",
    icon: Cpu,
  },
  {
    id: "patient-focused",
    label: "Patient-Focused Treatment",
    icon: HeartHandshake,
  },
  {
    id: "personalised-care",
    label: "Personalised Dental Care",
    icon: UserCheck,
  },
];

export function TrustHighlights() {
  return (
    <section
      aria-label="Clinic care highlights"
      className="w-full border-b border-white/10 bg-[#0A274E] py-6 sm:py-7"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#0E325E]/75 px-4 py-3.5 transition-colors duration-300 hover:border-[#5ACCE0]/40"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#5ACCE0]/15 text-[#5ACCE0]">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-medium leading-snug text-white">{item.label}</p>
                </div>
              );
            })}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
