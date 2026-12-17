"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/contact/actions";
import {
  initialContactFormState,
  type ContactFormState,
} from "@/app/contact/contact-form-state";
import { siteConfig } from "@/lib/site";

const interestOptions = [
  "Seren Nudge",
  "Business enquiry",
  "Partnership enquiry",
  "General enquiry",
] as const;

const inputClassName =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-charcoal placeholder:text-muted-light focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20";

export function ContactForm() {
  const [state, formAction, pending] = useActionState<ContactFormState, FormData>(
    submitContact,
    initialContactFormState,
  );

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center" role="status">
        <p className="text-lg font-semibold text-charcoal">Thank you for reaching out.</p>
        <p className="mt-2 text-muted">{state.message}</p>
        <p className="mt-4 text-sm text-muted-light">
          Prefer email? Reach us at{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-medium text-coral hover:underline"
          >
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="relative space-y-5" noValidate>
      {/* Autofill-safe honeypot — obscure name, not company/website */}
      <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="contact_sn_hp_token">Leave blank</label>
        <input
          id="contact_sn_hp_token"
          name="sn_hp_token"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          data-lpignore="true"
          data-1p-ignore="true"
          data-form-type="other"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-charcoal">
            Name <span className="text-coral">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputClassName}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-charcoal">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className={inputClassName}
            placeholder="Organisation name"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-charcoal">
            Email <span className="text-coral">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClassName}
            placeholder="you@company.co.za"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-charcoal">
            Phone <span className="text-muted-light">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputClassName}
            placeholder="+27 ..."
          />
        </div>
      </div>

      <div>
        <label htmlFor="interest" className="mb-1.5 block text-sm font-medium text-charcoal">
          What is this about?
        </label>
        <select
          id="interest"
          name="interest"
          className={inputClassName}
          defaultValue=""
        >
          <option value="" disabled>
            Select an option
          </option>
          {interestOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-charcoal">
          Message <span className="text-coral">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${inputClassName} resize-y`}
          placeholder="Tell us what you're building, managing, or trying to improve."
        />
      </div>

      {state.status === "error" && (
        <p
          className="rounded-xl border border-coral/30 bg-coral/10 px-4 py-3 text-sm leading-relaxed text-charcoal"
          role="alert"
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center rounded-full bg-coral px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-coral-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
