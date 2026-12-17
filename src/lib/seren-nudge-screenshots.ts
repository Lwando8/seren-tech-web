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
 */
export const serenNudgeScreenshots: ProductScreenshot[] = [
  {
    src: "/images/seren-nudge/business-dashboard.jpg",
    alt: "Seren Nudge business dashboard showing order overview and action items",
    caption: "Live business overview",
  },
  {
    src: "/images/seren-nudge/business-orders.jpg",
    alt: "Seren Nudge business orders screen showing active orders and pickup controls",
    caption: "Order queue and pickup control",
  },
  {
    src: "/images/seren-nudge/customer-home.jpg",
    alt: "Seren Nudge customer home screen with QR scan and order options",
    caption: "QR-first customer experience",
  },
  {
    src: "/images/seren-nudge/customer-tracking.jpg",
    alt: "Seren Nudge customer order tracking screen showing pickup status",
    caption: "Simple customer order tracking",
  },
  {
    src: "/images/seren-nudge/customer-orders.jpg",
    alt: "Seren Nudge customer orders screen showing order history and status",
    caption: "Customer order history",
  },
];

export function getAvailableSerenNudgeScreenshots(): ProductScreenshot[] {
  const publicDir = path.join(process.cwd(), "public");
  return serenNudgeScreenshots.filter((shot) =>
    fs.existsSync(path.join(publicDir, shot.src.replace(/^\//, ""))),
  );
}
