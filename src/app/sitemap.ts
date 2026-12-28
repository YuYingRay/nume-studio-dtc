import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://numestudio.com";
  const now = new Date();

  const staticRoutes = [
    "",
    "/archive",
    "/wholesale",
    "/policies/shipping",
    "/policies/returns",
    "/policies/privacy",
    "/llms.txt",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${siteUrl}/product/${p.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.95,
  }));

  return [...staticRoutes, ...productRoutes];
}
