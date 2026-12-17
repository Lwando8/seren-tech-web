"use server";

import {
  cleanFormValue,
  isHoneypotTripped,
  isValidEmail,
  sendTransactionalEmail,
} from "@/lib/resend-mail";
import type { SetupHelpFormState } from "./setup-help-state";

const MAX_LEN = {
  name: 120,
  businessName: 160,
  businessType: 120,
  city: 120,
  email: 200,
  phone: 40,
  message: 2000,
} as const;

export async function submitSetupHelp(
  _prevState: SetupHelpFormState,
  formData: FormData,
): Promise<SetupHelpFormState> {
  // Autofill-safe honeypot — obscure field name (not company/website/url).
  // Only silent-success for actual bot fills; Chrome must not autofill this.
  if (isHoneypotTripped(formData)) {
    return {
      status: "success",
      message: "Thanks — we've received your message and will follow up shortly.",
    };
  }

  const name = cleanFormValue(formData.get("name"), MAX_LEN.name);
  const businessName = cleanFormValue(formData.get("businessName"), MAX_LEN.businessName);
  const businessType = cleanFormValue(formData.get("businessType"), MAX_LEN.businessType);
  const city = cleanFormValue(formData.get("city"), MAX_LEN.city);
  const email = cleanFormValue(formData.get("email"), MAX_LEN.email);
  const phone = cleanFormValue(formData.get("phone"), MAX_LEN.phone);
  const message = cleanFormValue(formData.get("message"), MAX_LEN.message);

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

  const result = await sendTransactionalEmail({
    subject,
    text,
    replyTo: email,
  });

  if (!result.ok) {
    return {
      status: "error",
      message: result.message,
    };
  }

  return {
    status: "success",
    message: "Thanks — we've received your message and will follow up shortly.",
  };
}
