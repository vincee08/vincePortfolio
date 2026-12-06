import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolio";
import { caseStudyPath, projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/projects", ...projects.filter((project) => project.caseStudy).map(caseStudyPath)];
  return paths.map((path) => ({ url: new URL(path, portfolioData.personal.siteUrl).href }));
}
