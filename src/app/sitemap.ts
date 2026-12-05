import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://ansonboby.is-a.dev",
      // Fixed, not new Date() — a lastmod that changes every request is ignored by crawlers.
      lastModified: "2026-12-04",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
