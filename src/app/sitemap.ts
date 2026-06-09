import { MetadataRoute } from "next";
import { getPortfolio, Project } from "./actions";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://yeshhsite-development.vercel.app";
  
  // Dynamic portfolio loading
  let projects: Project[] = [];
  try {
    const data = await getPortfolio();
    projects = data.projects || [];
  } catch {
    // If loading fails, fallback to empty array
  }

  // Base entries
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
  ];

  // Project entries (for deep indexing)
  const projectRoutes: MetadataRoute.Sitemap = projects.map((project: Project) => ({
    url: `${baseUrl}/#project-${project.id || ""}`, // anchor structure for single-page portfolio
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...routes, ...projectRoutes];
}
