"use server";

import {
  cleanFormValue,
  isValidEmail,
  sendTransactionalEmail,
  warnIfHoneypotPresent,
} from "@/lib/resend-mail";
import type { SetupHelpFormState, SetupHelpValues } from "./setup-help-state";
import { emptySetupHelpValues } from "./setup-help-state";

const MAX_LEN = {
  name: 120,
  businessName: 160,
  businessType: 120,
  city: 120,
  email: 200,
  phone: 40,
  message: 2000,
} as const;

function readValues(formData: FormData): SetupHelpValues {
  return {
    name: cleanFormValue(formData.get("name"), MAX_LEN.name),
    businessName: cleanFormValue(formData.get("businessName"), MAX_LEN.businessName),
    businessType: cleanFormValue(formData.get("businessType"), MAX_LEN.businessType),
    city: cleanFormValue(formData.get("city"), MAX_LEN.city),
    email: cleanFormValue(formData.get("email"), MAX_LEN.email),
    phone: cleanFormValue(formData.get("phone"), MAX_LEN.phone),
    message: cleanFormValue(formData.get("message"), MAX_LEN.message),
  };
}

function errorState(
  values: SetupHelpValues,
  fieldErrors: SetupHelpFormState["fieldErrors"],
  message: string,
): SetupHelpFormState {
  return {
    status: "error",
    message,
    fieldErrors,
    values,
  };
}

export async function submitSetupHelp(
  _prevState: SetupHelpFormState,
  formData: FormData,
): Promise<SetupHelpFormState> {
  // Never silently drop — only warn if a legacy honeypot field is somehow present.
  warnIfHoneypotPresent(formData);

  const values = readValues(formData);
  const fieldErrors: SetupHelpFormState["fieldErrors"] = {};

  if (!values.name) fieldErrors.name = "Name is required.";
  if (!values.businessName) fieldErrors.businessName = "Business name is required.";
  if (!values.businessType) fieldErrors.businessType = "Business type is required.";
  if (!values.city) fieldErrors.city = "City is required.";
  if (!values.email) {
    fieldErrors.email = "Email is required.";
  } else if (!isValidEmail(values.email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (!values.message) fieldErrors.message = "Please tell us how we can help.";

  if (Object.keys(fieldErrors).length > 0) {
    return errorState(values, fieldErrors, "Please fix the highlighted fields and try again.");
  }

  const subject = `Seren Nudge setup help — ${values.businessName}`;
  const text = [
    "Seren Nudge setup help request",
    "",
    `Name: ${values.name}`,
    `Business name: ${values.businessName}`,
    `Business type: ${values.businessType}`,
    `City: ${values.city}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "—"}`,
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
    values: emptySetupHelpValues,
  };
}
