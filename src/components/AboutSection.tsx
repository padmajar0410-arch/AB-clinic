import Image from "next/image";
import Link from "next/link";
import {
  ClipboardCheck,
  UserRoundCheck,
  Microscope,
  Heart,
  Layers,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { MotionReveal } from "./MotionReveal";

const aboutCollagePhotos = [
  {
    src: "/images/about/about-01.jpg",
    alt: "AB Dental Hospital reception desk and patient waiting area",
  },
  {
    src: "/images/about/about-02.jpg",
    alt: "Dental treatment procedure inside AB Dental Hospital operatory",
  },
  {
    src: "/images/about/about-03.jpg",
    alt: "Modern dental chair and treatment suite at AB Dental Hospital",
  },
  {
    src: "/images/about/about-04.jpg",
    alt: "Dr. Abhishek Kumar consultation cabin at AB Dental Hospital",
  },
];

const aboutFeatures = [
  {
    title: "Personalised Treatment Planning",
    description: "Clear clinical discussions tailored to your oral health priorities and comfort.",
    icon: ClipboardCheck,
  },
  {
    title: "Experienced Dental Professionals",
    description: "Structured dental care led by qualified clinicians across key specialties.",
    icon: UserRoundCheck,
  },
  {
    title: "Modern Dental Technology",
    description: "Diagnostic and restorative workflows supported by contemporary clinical tools.",
    icon: Microscope,
  },
  {
    title: "Patient Comfort",
    description: "Calm, respectful appointments designed to ease dental anxiety at every visit.",
    icon: Heart,
  },
  {
    title: "Comprehensive Dental Care",
    description: "Preventive, restorative, orthodontic, and surgical consultations under one roof.",
    icon: Layers,
  },
  {
    title: "Hygiene and Safety",
    description: "Dedicated instrument sterilisation and clean clinical operatory standards.",
    icon: ShieldCheck,
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full bg-[#0A274E] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (~42%): Tall Arch Container with 4-Photo Clinic Collage */}
          <MotionReveal className="lg:col-span-5">
            <div className="mx-auto w-full max-w-[440px]">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-[20px] border border-[#5ACCE0]/35 bg-[#0E325E] p-2.5 shadow-[0_20px_50px_rgba(4,14,26,0.45)]">
                <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-2.5 overflow-hidden rounded-t-[999px] rounded-b-[14px]">
                  {aboutCollagePhotos.map((photo) => (
                    <div
                      key={photo.src}
                      className="group relative h-full w-full overflow-hidden rounded-lg bg-[#082246]"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 1024px) 45vw, 220px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Right Column (~58%): Content & 6-Block Feature Grid */}
          <MotionReveal delay={0.1} className="lg:col-span-7">
            <span className="inline-block rounded-full border border-[#5ACCE0]/35 bg-[#0E325E] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5ACCE0]">
              ABOUT AB DENTAL HOSPITAL
            </span>

            <h2 className="mt-4 text-[30px] font-bold leading-[1.18] tracking-tight text-white sm:text-[36px] lg:text-[40px]">
              Your Trusted Dental Hospital
            </h2>

            <div className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-[#D8EEF2] sm:text-[16px]">
              <p>
                AB Dental Hospital provides structured, patient-centred oral healthcare for
                individuals and families in Bengaluru, led by Dr. Abhishek Kumar (BDS) and our
                clinical team.
              </p>
              <p>
                Every visit begins with attentive listening, thorough clinical examination, and
                transparent guidance so you understand each stage of your dental care without
                pressure.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {aboutFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#0E325E]/90 p-4 transition-colors duration-300 hover:border-[#5ACCE0]/40"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#5ACCE0]/15 text-[#5ACCE0]">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold text-white">{feature.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#D8EEF2]/85">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 border-t border-white/10 pt-6">
              <Link
                href="/#contact"
                className="group inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full bg-[#5ACCE0] px-6 py-2.5 text-sm font-semibold text-[#082246] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Schedule Consultation</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
