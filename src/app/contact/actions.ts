"use server";

import {
  cleanFormValue,
  isValidEmail,
  sendTransactionalEmail,
  warnIfHoneypotPresent,
} from "@/lib/resend-mail";
import type { ContactFormState, ContactFormValues } from "./contact-form-state";
import { emptyContactFormValues } from "./contact-form-state";

const MAX_LEN = {
  name: 120,
  company: 160,
  email: 200,
  phone: 40,
  interest: 120,
  message: 2000,
} as const;

function readValues(formData: FormData): ContactFormValues {
  return {
    name: cleanFormValue(formData.get("name"), MAX_LEN.name),
    company: cleanFormValue(formData.get("company"), MAX_LEN.company),
    email: cleanFormValue(formData.get("email"), MAX_LEN.email),
    phone: cleanFormValue(formData.get("phone"), MAX_LEN.phone),
    interest: cleanFormValue(formData.get("interest"), MAX_LEN.interest),
    message: cleanFormValue(formData.get("message"), MAX_LEN.message),
  };
}

function errorState(
  values: ContactFormValues,
  fieldErrors: ContactFormState["fieldErrors"],
  message: string,
): ContactFormState {
  return {
    status: "error",
    message,
    fieldErrors,
    values,
  };
}

export async function submitContact(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Never silently drop — only warn if a legacy honeypot field is somehow present.
  warnIfHoneypotPresent(formData);

  const values = readValues(formData);
  const fieldErrors: ContactFormState["fieldErrors"] = {};

  if (!values.name) fieldErrors.name = "Name is required.";
  if (!values.email) {
    fieldErrors.email = "Email is required.";
  } else if (!isValidEmail(values.email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (!values.message) fieldErrors.message = "Message is required.";

  if (Object.keys(fieldErrors).length > 0) {
    return errorState(values, fieldErrors, "Please fix the highlighted fields and try again.");
  }

  const subject = `Seren Tech enquiry from ${values.name}`;
  const text = [
    "Seren Tech contact form",
    "",
    `Name: ${values.name}`,
    `Company: ${values.company || "—"}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "—"}`,
    `Interest: ${values.interest || "—"}`,
    "",
    "Message:",
    values.message,
  ].join("\n");

  const result = await sendTransactionalEmail({
    subject,
    text,
    replyTo: values.email,
  });

  if (!result.ok) {
    return errorState(values, {}, result.message);
  }

  return {
    status: "success",
    message: "Thanks — we've received your message and will follow up shortly.",
    fieldErrors: {},
    values: emptyContactFormValues,
  };
}
