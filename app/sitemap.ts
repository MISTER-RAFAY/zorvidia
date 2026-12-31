import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllPosts } from "@/lib/blog";

const baseUrl = "https://zorvidia.net";

// Real last-change dates per route group (update when a page changes;
// do not bump these just to look fresh).
const lastModified = {
  home: new Date("2026-12-31"),
  services: new Date("2026-12-31"),
  about: new Date("2026-12-31"),
  founders: new Date("2026-12-31"),
  faq: new Date("2026-12-31"),
  contact: new Date("2026-12-31"),
  privacy: new Date("2026-12-31"),
  terms: new Date("2026-12-10"),
};

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latestPost = posts
    .map((post) => new Date(post.updated || post.date))
    .filter((d) => !Number.isNaN(d.getTime()))
    .sort((a, b) => b.getTime() - a.getTime())[0];
  const latestPostDate = latestPost ?? lastModified.home;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: lastModified.home, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/services`, lastModified: lastModified.services, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: lastModified.about, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/founders`, lastModified: lastModified.founders, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: latestPostDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/faq`, lastModified: lastModified.faq, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: lastModified.contact, changeFrequency: "monthly", priority: 0.7 },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: lastModified.privacy,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    { url: `${baseUrl}/terms`, lastModified: lastModified.terms, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = [
    "guest-posting",
    "niche-edits",
    "link-building-packages",
    "digital-pr",
    "local-seo-citations",
  ].map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: lastModified.services,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const founderRoutes: MetadataRoute.Sitemap = siteConfig.founders.map(
    (founder) => ({
      url: `${baseUrl}/founders/${founder.slug}`,
      lastModified: lastModified.founders,
      changeFrequency: "monthly",
      priority: 0.6,
    }),
  );

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => {
    const postDate = new Date(post.updated || post.date);

    return {
      url: `${baseUrl}/blog/${post.slug}`,
      ...(Number.isNaN(postDate.getTime()) ? {} : { lastModified: postDate }),
      changeFrequency: "monthly",
      priority: 0.7,
    };
  });

  // Case studies, newsroom and speaking are intentionally excluded while
  // they are "Coming soon" pages with noindex metadata.
  return [...staticRoutes, ...serviceRoutes, ...founderRoutes, ...blogRoutes];
}
