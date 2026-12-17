import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SerenNudgeSetupHelpForm } from "@/components/ui/SerenNudgeSetupHelpForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get started with Seren Nudge",
  description:
    "Download Seren Nudge for merchants, sign up in the app, set up your menu and QR codes, and start taking online orders.",
  openGraph: {
    title: `Get started with Seren Nudge | ${siteConfig.name}`,
    description:
      "Self-serve onboarding for merchants — download the app, sign up, and start taking online orders.",
  },
};

const APP_STORE_URL = "https://apps.apple.com/za/app/seren-nudge/id6754396777";
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.serennudj.app";

const steps = [
  {
    title: "Download the merchant app",
    description: "Get Seren Nudge from the App Store or Google Play on your phone.",
  },
  {
    title: "Sign up in the app",
    description: "Create your merchant account and complete basic business details.",
  },
  {
    title: "Set up your menu and QR",
    description: "Add your menu, then share your QR so customers can order online.",
  },
  {
    title: "Start taking online orders",
    description:
      "Customers scan your QR, order online, and get notified when their order is ready.",
  },
] as const;

export default function SerenNudgeGetStartedPage() {
  return (
    <div className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,_var(--teal-soft),_transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl section-pad">
        <header className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-deep-teal">
            Seren Nudge · Merchants
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            Get started with Seren Nudge
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Self-serve for merchants: download the app, sign up, set up your menu and QR codes, and
            start taking online orders. Customers scan your QR, order online, and get notified when
            ready.
          </p>
        </header>

        <section
          className="mt-10 rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8"
          aria-labelledby="download-heading"
        >
          <h2 id="download-heading" className="text-lg font-semibold text-charcoal">
            Download for merchants
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            These store links are for business owners and staff setting up Seren Nudge — not for
            customers placing orders.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2"
            >
              <Image
                src="/badges/app-store-badge.svg"
                alt="Download on the App Store"
                width={156}
                height={52}
                className="h-[52px] w-auto"
                unoptimized
              />
            </a>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2"
            >
              <Image
                src="/badges/google-play-badge.png"
                alt="Get it on Google Play"
                width={180}
                height={70}
                className="h-[70px] w-auto"
                unoptimized
              />
            </a>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="steps-heading">
          <h2 id="steps-heading" className="text-lg font-semibold text-charcoal">
            How to get started
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-6"
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-soft text-sm font-semibold text-deep-teal"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-charcoal">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="mt-10 rounded-2xl border border-dashed border-border bg-background/60 p-6 sm:p-8"
          aria-labelledby="video-heading"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-light">
            Placeholder
          </p>
          <h2 id="video-heading" className="mt-2 text-lg font-semibold text-charcoal">
            Onboarding video
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            A short walkthrough for merchants will appear here. Hosting is not decided yet — no
            embed in this release.
          </p>
          <div
            className="mt-6 flex aspect-video w-full max-w-3xl items-center justify-center rounded-xl border border-border bg-surface text-sm text-muted-light"
            role="img"
            aria-label="Onboarding video placeholder"
          >
            Video coming soon
          </div>
        </section>

        <div className="mt-14 grid gap-8 lg:grid-cols-5 lg:gap-10">
          <aside className="flex flex-col gap-5 lg:col-span-2">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8">
              <h2 className="text-lg font-semibold text-charcoal">Pricing at a glance</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                One simple fee: <span className="font-semibold text-charcoal">7.5%</span> per
                completed order after the Free Trial. No monthly subscription plans.
              </p>
              <Link
                href="/pricing"
                className="mt-4 inline-flex text-sm font-semibold text-deep-teal underline-offset-2 hover:underline"
              >
                See pricing details &rarr;
              </Link>
            </div>

            <p className="text-sm text-muted">
              Prefer a general enquiry?{" "}
              <Link
                href="/contact"
                className="font-medium text-deep-teal underline-offset-2 hover:underline"
              >
                Contact Seren Tech
              </Link>
            </p>
          </aside>

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8 lg:p-10">
              <h2 className="mb-2 text-xl font-semibold text-charcoal">
                Need help getting set up?
              </h2>
              <p className="mb-8 text-sm leading-relaxed text-muted">
                Stuck on signup, menu setup, or QR codes? Send us a note and we&apos;ll help you get
                going.
              </p>
              <SerenNudgeSetupHelpForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
