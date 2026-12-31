import type { MetadataRoute } from "next";

const siteUrl = "https://yusufislamaras.vercel.app";
const languages = { tr: siteUrl, en: `${siteUrl}/en` };

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(languages).map((url) => ({
    url,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
