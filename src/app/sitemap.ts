import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000");
  const languages = Object.fromEntries(locales.map((l) => [l, `${base}/${l}`]));
  return locales.map((l) => ({
    url: `${base}/${l}`,
    changeFrequency: "monthly" as const,
    priority: l === "fr" ? 1 : 0.9,
    alternates: { languages },
  }));
}
