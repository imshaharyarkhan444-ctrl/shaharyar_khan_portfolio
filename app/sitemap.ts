import type { MetadataRoute } from "next";

const base =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://shaharyar-khan-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: base, changeFrequency: "monthly", priority: 1 }];
}
