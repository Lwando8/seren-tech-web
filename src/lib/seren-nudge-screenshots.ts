import fs from "node:fs";
import path from "node:path";

export type ProductScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

/**
 * Screenshots live under /images/seren-nudge (not /products/…), because
 * next.config redirects `/products/:path*` → `/seren-nudge` and would 308
 * any public assets under that prefix.
 *
 * Captured from the current merchant app and customer QR web flows
 * (staging demo data). Customers order on the web after scanning a
 * merchant QR; only merchants use the Seren Nudge app.
 */
export const serenNudgeScreenshots: ProductScreenshot[] = [
  {
    src: "/images/seren-nudge/business-dashboard.png",
    alt: "Seren Nudge merchant dashboard showing live order counts",
    caption: "Live business overview",
  },
  {
    src: "/images/seren-nudge/business-prep.png",
    alt: "Seren Nudge preparation queue showing orders being prepared",
    caption: "Order queue and pickup control",
  },
  {
    src: "/images/seren-nudge/business-qr.png",
    alt: "Seren Nudge merchant business QR that customers scan to order online",
    caption: "Merchant QR for online ordering",
  },
  {
    src: "/images/seren-nudge/customer-menu.png",
    alt: "Customer web menu after scanning the merchant QR",
    caption: "Customers order online from the QR menu",
  },
  {
    src: "/images/seren-nudge/customer-tracking.png",
    alt: "Customer order tracking page showing an order received and waiting for collection updates",
    caption: "Simple customer order tracking",
  },
];

export function getAvailableSerenNudgeScreenshots(): ProductScreenshot[] {
  const publicDir = path.join(process.cwd(), "public");
  return serenNudgeScreenshots.filter((shot) =>
    fs.existsSync(path.join(publicDir, shot.src.replace(/^\//, ""))),
  );
}
