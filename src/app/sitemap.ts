import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

const routes = [
  "/",
  "/about",
  "/seren-nudge",
  "/seren-nudge/request-access",
  "/contact",
  "/pricing",
  "/services",
  "/legal/privacy-policy",
  "/legal/terms-of-service",
  "/legal/business-terms",
  "/legal/event-vendor-terms",
  "/legal/acceptable-use-policy",
  "/legal/account-deletion",
  "/compliance/merchant-compliance-pack",
  "/compliance/payment-flow",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${siteConfig.url}${route === "/" ? "" : route}`,
    lastModified,
    changeFrequency: route === "/" || route.startsWith("/seren-nudge") ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.startsWith("/seren-nudge") ? 0.9 : 0.6,
  }));
}
