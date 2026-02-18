import type { MetadataRoute } from "next";
import { loadProgramStages } from "@/lib/cms/loaders";

const baseUrl = "https://www.archieinternational.school";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stages = await loadProgramStages();

  const staticRoutes = [
    "",
    "/our-learning-world",
    "/life-at-archie",
    "/academic-philosophy",
    "/admissions-pathway",
    "/parent-portal",
    "/news-and-calendar",
    "/connect-with-us",
    "/prospectus",
    "/privacy",
    "/safeguarding"
  ];

  const stageRoutes = stages.map((stage) => `/our-learning-world/${stage.key}`);

  return [...staticRoutes, ...stageRoutes].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7
  }));
}
