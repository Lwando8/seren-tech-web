"use server";

import { Resend } from "resend";
import { siteConfig } from "@/lib/site";

export type SetupHelpFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

export const initialSetupHelpState: SetupHelpFormState = {
  status: "idle",
  message: "",
};

const MAX_LEN = {
  name: 120,
  businessName: 160,
  businessType: 120,
  city: 120,
  email: 200,
  phone: 40,
  message: 2000,
} as const;

function clean(value: FormDataEntryValue | null, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function submitSetupHelp(
  _prevState: SetupHelpFormState,
  formData: FormData,
): Promise<SetupHelpFormState> {
  // Honeypot — bots that fill hidden fields get a silent success.
  const honeypot = clean(formData.get("company_website"), 200);
  if (honeypot) {
    return {
      status: "success",
      message: "Thanks — we've received your message and will follow up shortly.",
    };
  }

  const name = clean(formData.get("name"), MAX_LEN.name);
  const businessName = clean(formData.get("businessName"), MAX_LEN.businessName);
  const businessType = clean(formData.get("businessType"), MAX_LEN.businessType);
  const city = clean(formData.get("city"), MAX_LEN.city);
  const email = clean(formData.get("email"), MAX_LEN.email);
  const phone = clean(formData.get("phone"), MAX_LEN.phone);
  const message = clean(formData.get("message"), MAX_LEN.message);

  if (!name || !businessName || !businessType || !city || !email || !message) {
    return {
      status: "error",
      message: "Please fill in all required fields.",
    };
  }

  if (!isValidEmail(email)) {
    return {
      status: "error",
      message: "Please enter a valid email address.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return {
      status: "error",
      message: `Setup help email isn't configured yet. Please email us directly at ${siteConfig.email}.`,
    };
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    `Seren Tech <onboarding@${new URL(siteConfig.url).hostname.replace(/^www\./, "")}>`;
  const to = process.env.SETUP_HELP_TO_EMAIL?.trim() || siteConfig.email;

  const subject = `Seren Nudge setup help — ${businessName}`;
  const text = [
    "Seren Nudge setup help request",
    "",
    `Name: ${name}`,
    `Business name: ${businessName}`,
    `Business type: ${businessType}`,
    `City: ${city}`,
    `Email: ${email}`,
    `Phone: ${phone || "—"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject,
      text,
    });

    if (error) {
      console.error("Resend setup-help error:", error);
      return {
        status: "error",
        message: `We couldn't send your message right now. Please email ${siteConfig.email} directly.`,
      };
    }

    return {
      status: "success",
      message: "Thanks — we've received your message and will follow up shortly.",
    };
  } catch (err) {
    console.error("Resend setup-help exception:", err);
    return {
      status: "error",
      message: `We couldn't send your message right now. Please email ${siteConfig.email} directly.`,
    };
  }
}
