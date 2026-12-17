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
 * Mobile: tappable badges.
 * Desktop/tablet (md+): compact scannable QRs on deep-teal framed mint circles
 * with non-clickable store badge tags (no desktop store links).
 */
export function MerchantStoreDownload({
  heading = "Download for merchants",
  description = "These store links are for business owners and staff setting up Seren Nudge — not for customers placing orders.",
  headingId = "download-heading",
  className = "",
}: MerchantStoreDownloadProps) {
  return (
    <section
      className={`rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-6 ${className}`}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="text-lg font-semibold text-charcoal">
        {heading}
      </h2>
      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">{description}</p>

      {/* Mobile: tap badges */}
      <div className="mt-5 flex flex-wrap items-center gap-3 sm:gap-4 md:hidden">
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

      {/* Desktop / tablet (md+): compact branded circular QRs + non-clickable badge tags */}
      <div className="mt-5 hidden gap-8 md:flex md:flex-wrap">
        <div className="flex flex-col items-center gap-2.5 text-center">
          {/* Deep-teal frame + mint quiet zone; diameter > QR diagonal so finders aren't clipped */}
          <div className="flex h-48 w-48 items-center justify-center rounded-full bg-deep-teal p-2 shadow-soft">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#e8f7f5]">
              <Image
                src="/badges/app-store-qr.svg"
                alt="QR code for Seren Nudge on the App Store"
                width={120}
                height={120}
                className="h-[120px] w-[120px]"
                unoptimized
              />
            </div>
          </div>
          <p className="text-xs text-muted-light">Scan on your phone</p>
          <div className="pointer-events-none select-none" aria-hidden="true">
            <Image
              src="/badges/app-store-badge.svg"
              alt=""
              width={128}
              height={42}
              className="h-[40px] w-auto"
              unoptimized
            />
          </div>
        </div>

        <div className="flex flex-col items-center gap-2.5 text-center">
          <div className="flex h-48 w-48 items-center justify-center rounded-full bg-deep-teal p-2 shadow-soft">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#e8f7f5]">
              <Image
                src="/badges/play-store-qr.svg"
                alt="QR code for Seren Nudge on Google Play"
                width={120}
                height={120}
                className="h-[120px] w-[120px]"
                unoptimized
              />
            </div>
          </div>
          <p className="text-xs text-muted-light">Scan on your phone</p>
          <div className="pointer-events-none select-none" aria-hidden="true">
            <Image
              src="/badges/google-play-badge.png"
              alt=""
              width={140}
              height={54}
              className="h-[44px] w-auto"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
}
