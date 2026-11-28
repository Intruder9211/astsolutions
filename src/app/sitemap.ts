import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { ALL_SERVICES } from "@/lib/services";
import { BLOGS } from "@/lib/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;

  const staticRoutes = [
    "",
    "/about",
    "/cars",
    "/tempo",
    "/urbania",
    "/services",
    "/gallery",
    "/blogs",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceRoutes = ALL_SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = BLOGS.map((b) => ({
    url: `${base}/blogs/${b.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
