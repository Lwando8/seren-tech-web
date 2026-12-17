"use client";

import { FormEvent, startTransition, useActionState, useEffect, useState } from "react";
import { submitSetupHelp } from "@/app/seren-nudge/request-access/actions";
import {
  emptySetupHelpValues,
  initialSetupHelpState,
  type SetupHelpFormState,
  type SetupHelpValues,
} from "@/app/seren-nudge/request-access/setup-help-state";
import { fieldErrorId, focusFirstInvalidField, mergeFieldClass } from "@/lib/form-validation";
import { siteConfig } from "@/lib/site";

const businessTypeOptions = [
  "Restaurant / café",
  "Takeaway / fast food",
  "Event vendor / stall",
  "Retail with collection",
  "Other",
] as const;

const FIELD_ORDER: (keyof SetupHelpValues)[] = [
  "name",
  "businessName",
  "businessType",
  "city",
  "email",
  "phone",
  "message",
];

const inputClassName =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-charcoal placeholder:text-muted-light transition-colors focus:border-deep-teal focus:outline-none focus:ring-2 focus:ring-accent-teal/25";

function validateSetupHelp(values: SetupHelpValues): SetupHelpFormState["fieldErrors"] {
  const fieldErrors: SetupHelpFormState["fieldErrors"] = {};
  if (!values.name.trim()) fieldErrors.name = "Name is required.";
  if (!values.businessName.trim()) fieldErrors.businessName = "Business name is required.";
  if (!values.businessType.trim()) fieldErrors.businessType = "Business type is required.";
  if (!values.city.trim()) fieldErrors.city = "City is required.";
  if (!values.email.trim()) {
    fieldErrors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (!values.message.trim()) fieldErrors.message = "Please tell us how we can help.";
  return fieldErrors;
}

function resolveFieldErrors(
  state: SetupHelpFormState,
  clientErrors: SetupHelpFormState["fieldErrors"],
  cleared: ReadonlySet<string>,
): SetupHelpFormState["fieldErrors"] {
  const merged: SetupHelpFormState["fieldErrors"] = {};
  if (state.status === "error") {
    for (const key of FIELD_ORDER) {
      const message = state.fieldErrors[key];
      if (message && !cleared.has(key)) merged[key] = message;
    }
  }
  return { ...merged, ...clientErrors };
}

export function SerenNudgeSetupHelpForm() {
  const [state, formAction, pending] = useActionState<SetupHelpFormState, FormData>(
    submitSetupHelp,
    initialSetupHelpState,
  );
  // Controlled values are never wiped on error — only the success branch unmounts the form.
  const [values, setValues] = useState<SetupHelpValues>(emptySetupHelpValues);
  const [clientErrors, setClientErrors] = useState<SetupHelpFormState["fieldErrors"]>({});
  const [clearedFields, setClearedFields] = useState<ReadonlySet<string>>(() => new Set());

  const fieldErrors = resolveFieldErrors(state, clientErrors, clearedFields);

  useEffect(() => {
    if (state.status !== "error") return;
    const ids = FIELD_ORDER.filter((key) => state.fieldErrors[key] && !clearedFields.has(key)).map(
      String,
    );
    if (ids.length === 0) return;
    requestAnimationFrame(() => focusFirstInvalidField(ids));
  }, [state, clearedFields]);

  function updateField<K extends keyof SetupHelpValues>(key: K, value: SetupHelpValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setClientErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setClearedFields((prev) => {
      if (prev.has(key)) return prev;
      const next = new Set(prev);
      next.add(key);
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateSetupHelp(values);
    if (Object.keys(nextErrors).length > 0) {
      setClientErrors(nextErrors);
      setClearedFields(new Set());
      focusFirstInvalidField(FIELD_ORDER.filter((key) => nextErrors[key]).map(String));
      return;
    }

    setClientErrors({});
    setClearedFields(new Set());
    const formData = new FormData();
    for (const key of FIELD_ORDER) {
      formData.set(key, values[key]);
    }
    startTransition(() => {
      formAction(formData);
    });
  }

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

  const showBanner =
    Object.keys(fieldErrors).length > 0 ||
    (state.status === "error" && Boolean(state.message));
  const bannerMessage =
    Object.keys(fieldErrors).length > 0
      ? "Please fix the highlighted fields and try again."
      : state.message;

  return (
    <form onSubmit={handleSubmit} className="relative flex flex-col gap-6" noValidate>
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
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? fieldErrorId("name") : undefined}
            className={mergeFieldClass(inputClassName, Boolean(fieldErrors.name))}
            placeholder="Your name"
          />
          {fieldErrors.name ? (
            <p id={fieldErrorId("name")} className="mt-1.5 text-sm text-coral" role="alert">
              {fieldErrors.name}
            </p>
          ) : null}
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
            value={values.businessName}
            onChange={(e) => updateField("businessName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.businessName)}
            aria-describedby={fieldErrors.businessName ? fieldErrorId("businessName") : undefined}
            className={mergeFieldClass(inputClassName, Boolean(fieldErrors.businessName))}
            placeholder="Your business name"
          />
          {fieldErrors.businessName ? (
            <p id={fieldErrorId("businessName")} className="mt-1.5 text-sm text-coral" role="alert">
              {fieldErrors.businessName}
            </p>
          ) : null}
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
            value={values.businessType}
            onChange={(e) => updateField("businessType", e.target.value)}
            aria-invalid={Boolean(fieldErrors.businessType)}
            aria-describedby={fieldErrors.businessType ? fieldErrorId("businessType") : undefined}
            className={mergeFieldClass(inputClassName, Boolean(fieldErrors.businessType))}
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
          {fieldErrors.businessType ? (
            <p id={fieldErrorId("businessType")} className="mt-1.5 text-sm text-coral" role="alert">
              {fieldErrors.businessType}
            </p>
          ) : null}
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
            value={values.city}
            onChange={(e) => updateField("city", e.target.value)}
            aria-invalid={Boolean(fieldErrors.city)}
            aria-describedby={fieldErrors.city ? fieldErrorId("city") : undefined}
            className={mergeFieldClass(inputClassName, Boolean(fieldErrors.city))}
            placeholder="e.g. Johannesburg"
          />
          {fieldErrors.city ? (
            <p id={fieldErrorId("city")} className="mt-1.5 text-sm text-coral" role="alert">
              {fieldErrors.city}
            </p>
          ) : null}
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
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? fieldErrorId("email") : undefined}
            className={mergeFieldClass(inputClassName, Boolean(fieldErrors.email))}
            placeholder="you@business.co.za"
          />
          {fieldErrors.email ? (
            <p id={fieldErrorId("email")} className="mt-1.5 text-sm text-coral" role="alert">
              {fieldErrors.email}
            </p>
          ) : null}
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
            value={values.phone}
            onChange={(e) => updateField("phone", e.target.value)}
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
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? fieldErrorId("message") : undefined}
          className={`${mergeFieldClass(inputClassName, Boolean(fieldErrors.message))} resize-y`}
          placeholder="Tell us where you're stuck — app signup, menu setup, QR codes, or anything else."
        />
        {fieldErrors.message ? (
          <p id={fieldErrorId("message")} className="mt-1.5 text-sm text-coral" role="alert">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {showBanner ? (
        <p
          className="rounded-xl border border-coral/30 bg-coral/10 px-4 py-3 text-sm leading-relaxed text-charcoal"
          role="alert"
          data-testid="form-error-banner"
        >
          {bannerMessage}
        </p>
      ) : null}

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
