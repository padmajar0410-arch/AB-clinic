import { MapPin, Clock, Phone, ExternalLink } from "lucide-react";
import { clinicConfig, getVerifiedTelHref, isPlaceholder } from "@/config/clinic";
import { MotionReveal } from "./MotionReveal";

export function ContactCards() {
  const telHref = getVerifiedTelHref(clinicConfig.contact.phone);
  const mapsAvailable = !isPlaceholder(clinicConfig.contact.googleMapsUrl);

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
      {/* Card 1: Clinic Address */}
      <MotionReveal delay={0.04}>
        <div className="flex h-full flex-col justify-between rounded-[18px] bg-[#0E325E] p-6 text-white shadow-[0_12px_30px_rgba(10,39,78,0.14)]">
          <div>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5ACCE0]/15 text-[#5ACCE0]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-white">Clinic Address</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#D8EEF2]">
              {clinicConfig.address.full}
            </p>
          </div>
          <div className="mt-5">
            {mapsAvailable ? (
              <a
                href={clinicConfig.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5ACCE0] transition-colors hover:text-white"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </MotionReveal>

      {/* Card 2: Working Hours */}
      <MotionReveal delay={0.08}>
        <div className="flex h-full flex-col justify-between rounded-[18px] bg-[#0E325E] p-6 text-white shadow-[0_12px_30px_rgba(10,39,78,0.14)]">
          <div>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5ACCE0]/15 text-[#5ACCE0]">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-white">Working Hours</h3>
            <p className="mt-2.5 text-sm font-semibold text-[#5ACCE0]">
              {clinicConfig.contact.timings}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#D8EEF2]/85">
              {clinicConfig.contact.emergencyNote}
            </p>
          </div>
          <p className="mt-5 text-xs text-[#D8EEF2]/75">
            Bengaluru, Karnataka 560043
          </p>
        </div>
      </MotionReveal>

      {/* Card 3: Call for Appointments */}
      <MotionReveal delay={0.12}>
        <div className="flex h-full flex-col justify-between rounded-[18px] bg-[#0E325E] p-6 text-white shadow-[0_12px_30px_rgba(10,39,78,0.14)]">
          <div>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5ACCE0]/15 text-[#5ACCE0]">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-white">Call for Appointments</h3>
            <p className="mt-2.5 text-sm font-semibold text-white">
              {clinicConfig.contact.phoneDisplay}
            </p>
            {!isPlaceholder(clinicConfig.contact.email) && (
              <p className="mt-1.5 text-xs text-[#D8EEF2]/85">
                Email: {clinicConfig.contact.email}
              </p>
            )}
          </div>
          <div className="mt-5">
            {telHref ? (
              <a
                href={telHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#5ACCE0] px-5 py-2.5 text-xs font-bold text-[#082246] transition-colors hover:bg-white"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call Clinic Now</span>
              </a>
            ) : (
              <span className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#5ACCE0]/35 bg-[#0A274E] px-4 py-2 text-xs font-semibold text-[#5ACCE0]">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Direct Call Pending Verification</span>
              </span>
            )}
          </div>
        </div>
      </MotionReveal>
    </div>
  );
}
