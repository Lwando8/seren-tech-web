"use server";

import {
  cleanFormValue,
  isHoneypotTripped,
  isValidEmail,
  sendTransactionalEmail,
} from "@/lib/resend-mail";
import type { ContactFormState } from "./contact-form-state";

const MAX_LEN = {
  name: 120,
  company: 160,
  email: 200,
  phone: 40,
  interest: 120,
  message: 2000,
} as const;

export async function submitContact(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  if (isHoneypotTripped(formData)) {
    return {
      status: "success",
      message: "Thanks — we've received your message and will follow up shortly.",
    };
  }

  const name = cleanFormValue(formData.get("name"), MAX_LEN.name);
  const company = cleanFormValue(formData.get("company"), MAX_LEN.company);
  const email = cleanFormValue(formData.get("email"), MAX_LEN.email);
  const phone = cleanFormValue(formData.get("phone"), MAX_LEN.phone);
  const interest = cleanFormValue(formData.get("interest"), MAX_LEN.interest);
  const message = cleanFormValue(formData.get("message"), MAX_LEN.message);

  if (!name || !email || !message) {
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

  const subject = `Seren Tech enquiry from ${name}`;
  const text = [
    "Seren Tech contact form",
    "",
    `Name: ${name}`,
    `Company: ${company || "—"}`,
    `Email: ${email}`,
    `Phone: ${phone || "—"}`,
    `Interest: ${interest || "—"}`,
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
