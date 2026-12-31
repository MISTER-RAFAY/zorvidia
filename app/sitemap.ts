import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllPosts } from "@/lib/blog";

const baseUrl = "https://zorvidia.net";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/founders`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/faq`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.7 },
    {
      url: `${baseUrl}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    { url: `${baseUrl}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = [
    "guest-posting",
    "niche-edits",
    "link-building-packages",
    "digital-pr",
    "local-seo-citations",
  ].map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const founderRoutes: MetadataRoute.Sitemap = siteConfig.founders.map(
    (founder) => ({
      url: `${baseUrl}/founders/${founder.slug}`,
      changeFrequency: "monthly",
      priority: 0.6,
    }),
  );

  const blogRoutes: MetadataRoute.Sitemap = getAllPosts().map((post) => {
    const lastModified = new Date(post.date);

    return {
      url: `${baseUrl}/blog/${post.slug}`,
      ...(Number.isNaN(lastModified.getTime()) ? {} : { lastModified }),
      changeFrequency: "monthly",
      priority: 0.7,
    };
  });

  // Case studies, newsroom and speaking are intentionally excluded while
  // they are "Coming soon" pages with noindex metadata.
  return [...staticRoutes, ...serviceRoutes, ...founderRoutes, ...blogRoutes];
}
