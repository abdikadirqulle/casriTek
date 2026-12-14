import type { MetadataRoute } from "next"
import { services } from "@/content/services"
import { work } from "@/content/work"
import { getSiteUrl } from "@/lib/site"

const base = getSiteUrl()

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/portfolio", priority: 0.9 },
    { path: "/work", priority: 0.9 },
    { path: "/services", priority: 0.8 },
    { path: "/hosting", priority: 0.6 },
    { path: "/about", priority: 0.7 },
    { path: "/contact", priority: 0.7 },
  ].map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: r.priority,
  }))

  const serviceRoutes = services.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }))

  const workRoutes = work.map((w) => ({
    url: `${base}/work/${w.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: w.featured ? 0.8 : 0.6,
  }))

  return [...staticRoutes, ...serviceRoutes, ...workRoutes]
}
