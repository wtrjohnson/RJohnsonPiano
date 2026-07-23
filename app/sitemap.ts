import type { MetadataRoute } from "next";
import { getAllEvents, getPublishedPosts } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

const staticRoutes = [
  "",
  "/about",
  "/lessons",
  "/lessons/adults",
  "/contact",
  "/tuition",
  "/tuition/school-age-students",
  "/tuition/adult-students",
  "/tuition/festival-payments",
  "/events",
  "/policies",
  "/resources",
  "/testimonials",
  "/blog"
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, events] = await Promise.all([getPublishedPosts(), getAllEvents()]);
  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: siteUrl(route || "/"),
      lastModified: now,
      changeFrequency: route === "" ? "weekly" as const : "monthly" as const,
      priority: route === "" ? 1 : 0.7
    })),
    ...posts.map((post) => ({
      url: siteUrl(`/blog/${post.slug}`),
      lastModified: sitemapDate(post, "updatedAt") ?? sitemapDate(post, "publishedAt") ?? now,
      changeFrequency: "monthly" as const,
      priority: 0.6
    })),
    ...events
      .filter((event) => event.isPublished)
      .filter((event) => eventId(event))
      .map((event) => ({
        url: siteUrl(`/events/${eventId(event)}`),
        lastModified: sitemapDate(event, "updatedAt") ?? now,
        changeFrequency: "monthly" as const,
        priority: 0.45
      }))
  ];
}

function sitemapDate(value: unknown, key: string) {
  if (!value || typeof value !== "object" || !(key in value)) return null;
  const date = (value as Record<string, unknown>)[key];
  return date ? new Date(date as string | number | Date) : null;
}

function eventId(event: unknown) {
  if (event && typeof event === "object" && "id" in event) {
    const id = (event as { id?: unknown }).id;
    if (typeof id === "number" || typeof id === "string") return id;
  }
  return "";
}
