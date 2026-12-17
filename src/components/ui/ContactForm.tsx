"use client";

import { FormEvent, startTransition, useActionState, useEffect, useState } from "react";
import { submitContact } from "@/app/contact/actions";
import {
  emptyContactFormValues,
  initialContactFormState,
  type ContactFormState,
  type ContactFormValues,
} from "@/app/contact/contact-form-state";
import { fieldErrorId, focusFirstInvalidField, mergeFieldClass } from "@/lib/form-validation";
import { siteConfig } from "@/lib/site";

const interestOptions = [
  "Seren Nudge",
  "Business enquiry",
  "Partnership enquiry",
  "General enquiry",
] as const;

const FIELD_ORDER: (keyof ContactFormValues)[] = [
  "name",
  "company",
  "email",
  "phone",
  "interest",
  "message",
];

const inputClassName =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-charcoal placeholder:text-muted-light focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20";

function validateContact(values: ContactFormValues): ContactFormState["fieldErrors"] {
  const fieldErrors: ContactFormState["fieldErrors"] = {};
  if (!values.name.trim()) fieldErrors.name = "Name is required.";
  if (!values.email.trim()) {
    fieldErrors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (!values.message.trim()) fieldErrors.message = "Message is required.";
  return fieldErrors;
}

function resolveFieldErrors(
  state: ContactFormState,
  clientErrors: ContactFormState["fieldErrors"],
  cleared: ReadonlySet<string>,
): ContactFormState["fieldErrors"] {
  const merged: ContactFormState["fieldErrors"] = {};
  if (state.status === "error") {
    for (const key of FIELD_ORDER) {
      const message = state.fieldErrors[key];
      if (message && !cleared.has(key)) merged[key] = message;
    }
  }
  return { ...merged, ...clientErrors };
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState<ContactFormState, FormData>(
    submitContact,
    initialContactFormState,
  );
  // Controlled values are never wiped on error — only the success branch unmounts the form.
  const [values, setValues] = useState<ContactFormValues>(emptyContactFormValues);
  const [clientErrors, setClientErrors] = useState<ContactFormState["fieldErrors"]>({});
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

  function updateField<K extends keyof ContactFormValues>(key: K, value: ContactFormValues[K]) {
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
    const nextErrors = validateContact(values);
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

  const showBanner =
    Object.keys(fieldErrors).length > 0 ||
    (state.status === "error" && Boolean(state.message));
  const bannerMessage =
    Object.keys(fieldErrors).length > 0
      ? "Please fix the highlighted fields and try again."
      : state.message;

  return (
    <form onSubmit={handleSubmit} className="relative space-y-5" noValidate>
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
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-charcoal">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => updateField("company", e.target.value)}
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
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? fieldErrorId("email") : undefined}
            className={mergeFieldClass(inputClassName, Boolean(fieldErrors.email))}
            placeholder="you@company.co.za"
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
        <label htmlFor="interest" className="mb-1.5 block text-sm font-medium text-charcoal">
          What is this about?
        </label>
        <select
          id="interest"
          name="interest"
          value={values.interest}
          onChange={(e) => updateField("interest", e.target.value)}
          className={inputClassName}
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
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? fieldErrorId("message") : undefined}
          className={`${mergeFieldClass(inputClassName, Boolean(fieldErrors.message))} resize-y`}
          placeholder="Tell us what you're building, managing, or trying to improve."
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
        className="inline-flex w-full items-center justify-center rounded-full bg-coral px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-coral-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
