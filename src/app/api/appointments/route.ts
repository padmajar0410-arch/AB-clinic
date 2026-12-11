import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  appointmentFormSchema,
  normalizeIndianMobile,
} from "@/lib/appointmentSchema";
import { isPlaceholder } from "@/config/clinic";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = appointmentFormSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Invalid appointment fields.";
    return NextResponse.json(
      { ok: false, message: firstIssue },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Reject spam honeypot or incorrect arithmetic answer
  if (data.honeypot && data.honeypot.trim().length > 0) {
    return NextResponse.json(
      { ok: false, message: "Spam filter triggered." },
      { status: 400 }
    );
  }

  if (
    data.verificationExpected &&
    data.verificationAnswer?.trim() !== data.verificationExpected.trim()
  ) {
    return NextResponse.json(
      { ok: false, message: "Spam verification answer is incorrect. Please check and retry." },
      { status: 400 }
    );
  }

  const normalizedMobile = normalizeIndianMobile(data.mobileNumber);

  // Check environment variables before attempting live email delivery
  const toEmail = process.env.APPOINTMENT_TO_EMAIL?.trim() ?? "";
  const smtpHost = process.env.SMTP_HOST?.trim() ?? "";
  const smtpPort = Number(process.env.SMTP_PORT || "587");
  const smtpSecure = process.env.SMTP_SECURE === "true";
  const smtpUser = process.env.SMTP_USER?.trim() ?? "";
  const smtpPass = process.env.SMTP_PASS?.trim() ?? "";
  const fromEmail =
    process.env.SMTP_FROM_EMAIL?.trim() || "noreply@abdentalhospital.com";

  const hasVerifiedRecipient =
    Boolean(toEmail) && !isPlaceholder(toEmail) && toEmail.includes("@");
  const hasSmtpCredentials = Boolean(smtpHost && smtpUser && smtpPass);

  if (!hasVerifiedRecipient || !hasSmtpCredentials) {
    return NextResponse.json(
      {
        ok: true,
        deliveryMode: "validation-only",
        message:
          "Your appointment request passed validation. Live email delivery is currently in standby until AB Dental Hospital's official recipient email and SMTP credentials are configured.",
        submissionSummary: {
          fullName: data.fullName,
          mobileNumber: `+91 ${normalizedMobile}`,
          treatment: data.treatment,
          preferredDate: data.preferredDate || "Not specified",
        },
      },
      { status: 200 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"AB Dental Hospital Website" <${fromEmail}>`,
      to: toEmail,
      subject: `New Appointment Request: ${data.fullName} (${data.treatment})`,
      text: [
        "New Appointment Request — AB Dental Hospital (HBR Layout, Bangalore)",
        `Full Name: ${data.fullName}`,
        `Mobile Number: +91 ${normalizedMobile}`,
        `Treatment / Concern: ${data.treatment}`,
        `Preferred Date: ${data.preferredDate || "Not specified"}`,
        `Message: ${data.message || "None"}`,
      ].join("\n"),
    });

    return NextResponse.json(
      {
        ok: true,
        deliveryMode: "smtp",
        message:
          "Thank you. Your appointment request has been received by AB Dental Hospital. Our clinic team will contact you shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Appointment email dispatch error:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not dispatch your request due to a mail server error. Please try again later.",
      },
      { status: 500 }
    );
  }
}
