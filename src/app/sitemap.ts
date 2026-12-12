import type { MetadataRoute } from "next";
import { business } from "@/data/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/packages",
    "/packages/kashmir-valley-houseboat-5n6d",
    "/packages/kashmir-tour-package-4n5d",
    "/packages/complete-kashmir",
    "/experiences",
    "/fleet",
    "/about",
    "/pre-wedding-shoot-kashmir",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/sitemap",
  ];
  return routes.map((route) => ({
    url: `${business.siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" as const : "monthly" as const,
    priority: route === "" ? 1 : route.startsWith("/packages/") ? 0.8 : 0.7,
  }));
}
