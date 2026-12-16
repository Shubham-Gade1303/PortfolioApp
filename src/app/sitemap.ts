import type { MetadataRoute } from "next";
import { ACADEMIC_PROJECTS, PROJECTS, SITE_URL } from "@/constants/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectUrls = [...PROJECTS, ...ACADEMIC_PROJECTS].map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/resume`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projectUrls,
  ];
}
