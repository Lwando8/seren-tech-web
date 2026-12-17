"use client";

import { useActionState } from "react";
import { submitSetupHelp } from "@/app/seren-nudge/request-access/actions";
import {
  initialSetupHelpState,
  type SetupHelpFormState,
} from "@/app/seren-nudge/request-access/setup-help-state";
import { siteConfig } from "@/lib/site";

const businessTypeOptions = [
  "Restaurant / café",
  "Takeaway / fast food",
  "Event vendor / stall",
  "Retail with collection",
  "Other",
] as const;

const inputClassName =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-charcoal placeholder:text-muted-light transition-colors focus:border-deep-teal focus:outline-none focus:ring-2 focus:ring-accent-teal/25";

export function SerenNudgeSetupHelpForm() {
  const [state, formAction, pending] = useActionState<SetupHelpFormState, FormData>(
    submitSetupHelp,
    initialSetupHelpState,
  );

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-border bg-background p-8 sm:p-10" role="status">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-deep-teal">
          Message sent
        </p>
        <p className="mt-3 text-xl font-semibold text-charcoal">Thank you — we&apos;ve got it</p>
        <p className="mt-4 leading-relaxed text-muted">{state.message}</p>
        <p className="mt-5 text-sm text-muted-light">
          Prefer email? Reach us at{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-medium text-deep-teal underline-offset-2 hover:underline"
          >
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="relative flex flex-col gap-6" noValidate>
      {/* Autofill-safe honeypot — obscure name (not company/website; Chrome was autofilling those) */}
      <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="setup_sn_hp_token">Leave blank</label>
        <input
          id="setup_sn_hp_token"
          name="sn_hp_token"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          data-lpignore="true"
          data-1p-ignore="true"
          data-form-type="other"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-charcoal">
            Name <span className="text-deep-teal">*</span>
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
          <label htmlFor="businessName" className="mb-1.5 block text-sm font-medium text-charcoal">
            Business name <span className="text-deep-teal">*</span>
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            required
            autoComplete="organization"
            className={inputClassName}
            placeholder="Your business name"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="businessType" className="mb-1.5 block text-sm font-medium text-charcoal">
            Business type <span className="text-deep-teal">*</span>
          </label>
          <select
            id="businessType"
            name="businessType"
            required
            className={inputClassName}
            defaultValue=""
          >
            <option value="" disabled>
              Select a type
            </option>
            {businessTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="city" className="mb-1.5 block text-sm font-medium text-charcoal">
            City <span className="text-deep-teal">*</span>
          </label>
          <input
            id="city"
            name="city"
            type="text"
            required
            autoComplete="address-level2"
            className={inputClassName}
            placeholder="e.g. Johannesburg"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-charcoal">
            Email <span className="text-deep-teal">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClassName}
            placeholder="you@business.co.za"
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
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-charcoal">
          How can we help? <span className="text-deep-teal">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${inputClassName} resize-y`}
          placeholder="Tell us where you're stuck — app signup, menu setup, QR codes, or anything else."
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
        className="inline-flex w-full items-center justify-center rounded-full bg-deep-teal px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:bg-coral-hover hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
