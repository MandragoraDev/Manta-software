import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = ["", "/servicios", "/proyectos", "/nosotros", "/contacto"].map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const caseStudies: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteConfig.url}/proyectos/${project.slug}`,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...pages, ...caseStudies];
}
