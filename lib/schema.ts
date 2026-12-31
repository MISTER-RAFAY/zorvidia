import { siteConfig } from "@/config/site";
import type { Service } from "@/lib/services";

export const SITE_URL = "https://zorvidia.net";
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

type JsonLdObject = Record<string, unknown>;

const sameAs = [
  siteConfig.socials.facebook,
  siteConfig.socials.instagram,
  siteConfig.socials.x,
].filter(Boolean);

export const organizationSchema: JsonLdObject = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: siteConfig.name,
  slogan: siteConfig.tagline,
  description: siteConfig.description,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo.png`,
  },
  email: siteConfig.email,
  sameAs,
  founder: siteConfig.founders.map((f) => ({
    "@type": "Person",
    "@id": `${SITE_URL}/founders/${f.slug}#person`,
    name: f.name,
    url: `${SITE_URL}/founders/${f.slug}`,
  })),
};

export const websiteSchema: JsonLdObject = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: siteConfig.name,
  url: SITE_URL,
  description: siteConfig.description,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
};

/** Organization + WebSite, rendered once in the root layout (every page). */
export const siteSchema: JsonLdObject = {
  "@context": "https://schema.org",
  "@graph": [organizationSchema, websiteSchema],
};

export function breadcrumbSchema(
  items: { name: string; path: string }[]
): JsonLdObject {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqSchema(
  faqs: readonly { question: string; answer: string }[]
): JsonLdObject {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function serviceSchema(service: Service): JsonLdObject {
  const url = `${SITE_URL}/services/${service.slug}`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url,
    provider: { "@id": ORG_ID },
    mainEntityOfPage: url,
  };
}

/** Service + its visible FAQs + breadcrumb, for the 5 service pages. */
export function servicePageSchema(service: Service): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@graph": [
      serviceSchema(service),
      faqSchema(service.faqs.map((f) => ({ question: f.q, answer: f.a }))),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.name, path: `/services/${service.slug}` },
      ]),
    ],
  };
}

export function faqPageSchema(
  faqs: readonly { question: string; answer: string }[]
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@graph": [
      faqSchema(faqs),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "FAQ", path: "/faq" },
      ]),
    ],
  };
}

export function blogPostSchema(post: {
  slug: string;
  title: string;
  date: string;
  author?: string;
  updated?: string;
  description: string;
}): JsonLdObject {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const authorFounder = post.author
    ? siteConfig.founders.find((f) => f.name === post.author)
    : undefined;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updated || post.date,
        url,
        image: `${SITE_URL}/opengraph-image`,
        inLanguage: "en",
        author: authorFounder
          ? {
              "@type": "Person",
              "@id": `${SITE_URL}/founders/${authorFounder.slug}#person`,
              name: authorFounder.name,
              url: `${SITE_URL}/founders/${authorFounder.slug}`,
            }
          : { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        mainEntityOfPage: url,
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path: `/blog/${post.slug}` },
      ]),
    ],
  };
}

export function founderPageSchema(founder: {
  slug: string;
  name: string;
  role: string;
  bio: string;
  email: string;
  linkedin: string;
  photo: string;
}): JsonLdObject {
  const url = `${SITE_URL}/founders/${founder.slug}`;
  const person: JsonLdObject = {
    "@type": "Person",
    "@id": `${url}#person`,
    name: founder.name,
    jobTitle: founder.role,
    description: founder.bio,
    url,
    image: `${SITE_URL}${founder.photo}`,
    worksFor: { "@id": ORG_ID },
  };
  if (founder.email) person.email = founder.email;
  if (founder.linkedin) person.sameAs = [founder.linkedin];
  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Founders", path: "/founders" },
        { name: founder.name, path: `/founders/${founder.slug}` },
      ]),
    ],
  };
}
