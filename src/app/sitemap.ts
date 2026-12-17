import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/projects", "/skills", "/experience", "/education", "/resume", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${profile.siteUrl}${p}` })),
    ...projects.map((p) => ({ url: `${profile.siteUrl}/projects/${p.slug}` })),
  ];
}
