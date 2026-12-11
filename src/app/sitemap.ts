import type { MetadataRoute } from "next";
import { business } from "@/data/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/packages", "/experiences", "/fleet", "/about", "/pre-wedding-shoot-kashmir", "/contact", "/privacy-policy", "/terms"];
  return routes.map((route) => ({ url: `${business.siteUrl}${route}`, changeFrequency: "monthly" as const, priority: route === "" ? 1 : 0.7 }));
}
