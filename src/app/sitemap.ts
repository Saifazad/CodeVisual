import type { MetadataRoute } from "next";
import { TRACKS } from "@/data/curriculum";
import { COMPILER_LANGUAGES } from "@/lib/compilerTemplates";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://codevisual.dev";
const LAST_MODIFIED = new Date("2026-12-09T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/tutorials`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/tracks`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/practice`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/tools`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/compiler`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/learn`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const compilerRoutes: MetadataRoute.Sitemap = COMPILER_LANGUAGES.map((l) => ({
    url: `${BASE_URL}/compiler/${l.id}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const lessonRoutes: MetadataRoute.Sitemap = TRACKS.flatMap((t) =>
    t.modules.flatMap((m) =>
      m.lessons.map((l) => ({
        url: `${BASE_URL}/learn/${l.slug}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: "monthly" as const,
        priority: 0.85,
      }))
    )
  );

  return [...staticRoutes, ...compilerRoutes, ...lessonRoutes];
}
