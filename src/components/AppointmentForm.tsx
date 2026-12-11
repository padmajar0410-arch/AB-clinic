"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Loader2,
  Phone,
  Stethoscope,
  User,
} from "lucide-react";
import {
  appointmentFormSchema,
  type AppointmentFormValues,
} from "@/lib/appointmentSchema";
import { treatmentsData } from "@/data/treatments";
import { MotionReveal } from "./MotionReveal";

const inputClasses =
  "w-full rounded-full border border-[#DDEAF3] bg-white/95 py-3.5 pr-4 pl-11 text-sm font-medium text-[#0A274E] placeholder-[#5B758B] shadow-[0_2px_10px_rgba(10,39,78,0.03)] transition-all duration-200 hover:border-[#9EC6DF] focus:border-[#0B397B] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#0B397B]/15";

export function AppointmentForm() {
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentFormSchema),
    defaultValues: {
      fullName: "",
      mobileNumber: "",
      treatment: "",
      preferredDate: "",
      honeypot: "",
    },
  });

  const onSubmit = async (values: AppointmentFormValues) => {
    setSubmitState({ status: "idle", message: "" });
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setSubmitState({
          status: "error",
          message:
            data.message ||
            "Unable to process your request right now. Please verify your details and try again.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message:
          data.message ||
          "Your appointment request has been received. Our AB Dental team will contact you shortly.",
      });
      reset({
        fullName: "",
        mobileNumber: "",
        treatment: "",
        preferredDate: "",
        honeypot: "",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: "A network error occurred while submitting your request. Please try again.",
      });
    }
  };

  return (
    <MotionReveal className="h-full">
      <div
        id="book-appointment"
        className="relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/95 bg-white/92 shadow-[0_22px_54px_rgba(8,42,92,0.12)] backdrop-blur-md"
      >
        {/* Dark blue header matching reference card */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#072B61] via-[#0B397B] to-[#0E448E] px-6 py-5 text-white sm:px-7">
          <div className="relative flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#072B61] shadow-sm">
              <CalendarCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white sm:text-[22px]">
                Book an Appointment
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-[#D4E6FA] sm:text-[13px]">
                Take the first step towards a healthier, brighter smile.
              </p>
            </div>
          </div>
        </div>

        {/* Crisp white form body with subtle bottom-left curved light-blue wash */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="relative flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-44 w-[82%] rounded-tr-[140px] bg-gradient-to-tr from-[#D9ECF8]/65 via-[#E8F4FC]/35 to-transparent"
          />

          {/* Honeypot field for bot filtering */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="company-field">Leave blank</label>
            <input
              id="company-field"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("honeypot")}
            />
          </div>

          <div className="relative z-10 space-y-4">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="sr-only">
                Full name
              </label>
              <div className="relative">
                <User
                  className="pointer-events-none absolute top-1/2 left-4 h-[18px] w-[18px] -translate-y-1/2 text-[#466278]"
                  aria-hidden="true"
                />
                <input
                  id="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  aria-invalid={Boolean(errors.fullName)}
                  className={inputClasses}
                  {...register("fullName")}
                />
              </div>
              {errors.fullName && (
                <p className="mt-1.5 pl-3 text-xs font-medium text-rose-600">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Mobile Number */}
            <div>
              <label htmlFor="mobileNumber" className="sr-only">
                Mobile number
              </label>
              <div className="relative">
                <Phone
                  className="pointer-events-none absolute top-1/2 left-4 h-[18px] w-[18px] -translate-y-1/2 text-[#466278]"
                  aria-hidden="true"
                />
                <input
                  id="mobileNumber"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="Mobile number"
                  aria-invalid={Boolean(errors.mobileNumber)}
                  className={inputClasses}
                  {...register("mobileNumber")}
                />
              </div>
              {errors.mobileNumber && (
                <p className="mt-1.5 pl-3 text-xs font-medium text-rose-600">
                  {errors.mobileNumber.message}
                </p>
              )}
            </div>

            {/* Select Treatment */}
            <div>
              <label htmlFor="treatment" className="sr-only">
                Select treatment
              </label>
              <div className="relative">
                <Stethoscope
                  className="pointer-events-none absolute top-1/2 left-4 h-[18px] w-[18px] -translate-y-1/2 text-[#466278]"
                  aria-hidden="true"
                />
                <select
                  id="treatment"
                  aria-invalid={Boolean(errors.treatment)}
                  className={`${inputClasses} cursor-pointer appearance-none pr-10`}
                  {...register("treatment")}
                >
                  <option value="">Select treatment</option>
                  {treatmentsData.map((t) => (
                    <option key={t.slug} value={t.title}>
                      {t.title}
                    </option>
                  ))}
                  <option value="General Consultation / Toothache">
                    General Consultation / Toothache
                  </option>
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[#466278]"
                >
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </div>
              {errors.treatment && (
                <p className="mt-1.5 pl-3 text-xs font-medium text-rose-600">
                  {errors.treatment.message}
                </p>
              )}
            </div>

            {/* Preferred Date */}
            <div className="pt-1">
              <label
                htmlFor="preferredDate"
                className="mb-1.5 block pl-1 text-[11px] font-bold uppercase tracking-[0.09em] text-[#28425B]"
              >
                PREFERRED DATE
              </label>
              <div className="relative">
                <Calendar
                  className="pointer-events-none absolute top-1/2 left-4 h-[18px] w-[18px] -translate-y-1/2 text-[#466278]"
                  aria-hidden="true"
                />
                <input
                  id="preferredDate"
                  type="date"
                  aria-label="Preferred date"
                  className={inputClasses}
                  {...register("preferredDate")}
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 space-y-3 pt-2">
            {submitState.status !== "idle" && (
              <div
                role="status"
                className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                  submitState.status === "success"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                    : "border-rose-200 bg-rose-50 text-rose-900"
                }`}
              >
                {submitState.status === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                )}
                <p>{submitState.message}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#072B61] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(7,43,97,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0D418B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#072B61] disabled:cursor-not-allowed disabled:opacity-70 sm:text-[15px]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Sending Request...</span>
                </>
              ) : (
                <>
                  <span>Request Appointment</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </MotionReveal>
  );
}
