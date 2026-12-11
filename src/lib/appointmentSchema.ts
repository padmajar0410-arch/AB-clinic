import { z } from "zod";

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export const appointmentFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(80, "Name cannot exceed 80 characters."),
  mobileNumber: z
    .string()
    .trim()
    .refine(
      (val) => /^[6-9]\d{9}$/.test(normalizeIndianMobile(val)),
      "Please enter a valid 10-digit Indian mobile number (e.g., 98XXXXXXXX)."
    ),
  treatment: z
    .string()
    .trim()
    .min(1, "Please select a treatment or dental concern."),
  preferredDate: z.string().trim().optional(),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be 1000 characters or fewer.")
    .optional(),
  honeypot: z.string().max(0, "Invalid submission.").optional(),
  verificationAnswer: z.string().trim().optional(),
  verificationExpected: z.string().trim().optional(),
});

export type AppointmentFormValues = z.infer<typeof appointmentFormSchema>;
