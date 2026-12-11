import { doctorsData } from "@/data/doctors";
import { DoctorCard } from "./DoctorCard";
import { MotionReveal } from "./MotionReveal";

export function DoctorsSection() {
  return (
    <section
      id="doctors"
      className="w-full bg-[#ECF8FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <MotionReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#0A274E] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
            MEET OUR DOCTOR
          </span>
          <h2 className="mt-4 text-[32px] font-bold leading-tight tracking-tight text-[#0A274E] sm:text-[38px] lg:text-[40px]">
            Experienced Hands, Gentle Care
          </h2>
        </MotionReveal>

        <div className="mt-12 space-y-6">
          {doctorsData.map((doctor, index) => (
            <MotionReveal key={doctor.id} delay={index * 0.08}>
              <DoctorCard doctor={doctor} />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
