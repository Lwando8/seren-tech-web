import { Resend } from "resend";
import { siteConfig } from "@/lib/site";

export type MailResult =
  | { ok: true }
  | { ok: false; message: string };

export function getResendConfig():
  | { ok: true; apiKey: string; from: string; to: string }
  | { ok: false; message: string } {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return {
      ok: false,
      message: `Email isn't configured yet. Please email us directly at ${siteConfig.email}.`,
    };
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    `Seren Tech <onboarding@${new URL(siteConfig.url).hostname.replace(/^www\./, "")}>`;
  const to = process.env.SETUP_HELP_TO_EMAIL?.trim() || siteConfig.email;

  return { ok: true, apiKey, from, to };
}

export async function sendTransactionalEmail(options: {
  subject: string;
  text: string;
  replyTo: string;
}): Promise<MailResult> {
  const config = getResendConfig();
  if (!config.ok) {
    return { ok: false, message: config.message };
  }

  try {
    const resend = new Resend(config.apiKey);
    const { error } = await resend.emails.send({
      from: config.from,
      to: [config.to],
      replyTo: options.replyTo,
      subject: options.subject,
      text: options.text,
    });

    if (error) {
      console.error("Resend send error:", error);
      return {
        ok: false,
        message: `We couldn't send your message right now. Please email ${siteConfig.email} directly.`,
      };
    }

    return { ok: true };
  } catch (err) {
    console.error("Resend send exception:", err);
    return {
      ok: false,
      message: `We couldn't send your message right now. Please email ${siteConfig.email} directly.`,
    };
  }
}

/** Shared field cleaners for form server actions. */
export function cleanFormValue(value: FormDataEntryValue | null, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Soft spam signal only — never silently drop or fake-success a submission.
 * Hidden autofill traps previously discarded real merchants; we only log now.
 */
export function warnIfHoneypotPresent(formData: FormData, fieldName = "sn_hp_token"): void {
  const value = cleanFormValue(formData.get(fieldName), 200);
  if (value.length > 0) {
    console.warn(
      `[form] Unexpected honeypot field "${fieldName}" was filled; submission still processed.`,
    );
  }
}
