import Image from "next/image";
import {
  SEREN_NUDGE_APP_STORE_URL,
  SEREN_NUDGE_PLAY_STORE_URL,
} from "@/lib/store-links";

type MerchantStoreDownloadProps = {
  /** Optional heading override (default: Download for merchants) */
  heading?: string;
  /** Optional supporting copy */
  description?: string;
  headingId?: string;
  className?: string;
};

/**
 * Merchant-only store badges.
 * Mobile: tappable badges. Desktop/tablet (md+): scannable QRs with "Scan on your phone".
 */
export function MerchantStoreDownload({
  heading = "Download for merchants",
  description = "These store links are for business owners and staff setting up Seren Nudge — not for customers placing orders.",
  headingId = "download-heading",
  className = "",
}: MerchantStoreDownloadProps) {
  return (
    <section
      className={`rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8 ${className}`}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="text-lg font-semibold text-charcoal">
        {heading}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{description}</p>

      {/* Mobile: tap badges */}
      <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4 md:hidden">
        <a
          href={SEREN_NUDGE_APP_STORE_URL}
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
          href={SEREN_NUDGE_PLAY_STORE_URL}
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

      {/* Desktop / tablet (md+): scannable QRs */}
      <div className="mt-6 hidden gap-8 md:flex md:flex-wrap">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="rounded-xl border border-border bg-background p-3">
            <Image
              src="/badges/app-store-qr.svg"
              alt="QR code for Seren Nudge on the App Store"
              width={148}
              height={148}
              className="h-[148px] w-[148px]"
              unoptimized
            />
          </div>
          <p className="text-sm font-medium text-charcoal">App Store</p>
          <p className="text-xs text-muted-light">Scan on your phone</p>
          <a
            href={SEREN_NUDGE_APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-deep-teal underline-offset-2 hover:underline"
          >
            Or open App Store link
          </a>
        </div>
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="rounded-xl border border-border bg-background p-3">
            <Image
              src="/badges/play-store-qr.svg"
              alt="QR code for Seren Nudge on Google Play"
              width={148}
              height={148}
              className="h-[148px] w-[148px]"
              unoptimized
            />
          </div>
          <p className="text-sm font-medium text-charcoal">Google Play</p>
          <p className="text-xs text-muted-light">Scan on your phone</p>
          <a
            href={SEREN_NUDGE_PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-deep-teal underline-offset-2 hover:underline"
          >
            Or open Play Store link
          </a>
        </div>
      </div>
    </section>
  );
}
