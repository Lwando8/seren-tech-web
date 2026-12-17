import Link from "next/link";

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type TransactionFeeCardProps = {
  rateLabel: string;
  unit: string;
  headline: string;
  description: string;
  features: readonly string[];
  billingNote: string;
  cta: string;
  ctaNote?: string | null;
  href?: string;
};

export function TransactionFeeCard({
  rateLabel,
  unit,
  headline,
  description,
  features,
  billingNote,
  cta,
  ctaNote,
  href = "/seren-nudge/request-access",
}: TransactionFeeCardProps) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-coral/40 bg-surface p-8 shadow-[0_8px_30px_rgba(28,28,30,0.06)] ring-1 ring-coral/20 sm:p-10">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent-teal">
        {headline}
      </p>

      <div className="mt-5 flex flex-wrap items-baseline gap-2">
        <span className="text-5xl font-bold tracking-tight text-charcoal sm:text-6xl">
          {rateLabel}
        </span>
        <span className="text-base text-muted sm:text-lg">{unit}</span>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">{description}</p>

      <ul className="mt-8 flex-1 space-y-3.5">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-charcoal">
            <CheckIcon className="mt-0.5 size-5 shrink-0 text-coral" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm font-medium text-charcoal">{billingNote}</p>

      <div className="mt-8">
        <Link
          href={href}
          className="inline-flex w-full items-center justify-center rounded-full bg-coral px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-coral-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
        >
          {cta}
        </Link>
        {ctaNote && (
          <p className="mt-3 text-center text-xs text-muted-light">{ctaNote}</p>
        )}
      </div>
    </article>
  );
}
