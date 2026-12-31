import type { Metadata } from "next";
import Contact from "@/components/Contact";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact | Zorvidia",
  description: "Request a free quote from Zorvidia for guest posting, niche edits, link building, digital PR or local SEO. Tell us about your website and goals to start.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ founder?: string; service?: string }>;
}) {
  const { founder: rawFounder, service } = await searchParams;
  const founder = rawFounder === "rafya" ? "rafay" : rawFounder;
  const match = siteConfig.founders.find((f) => f.slug === founder);

  return (
    <main className="pt-6">
      <Contact
        founder={match?.slug}
        founderName={match?.name}
        defaultService={service}
        headingAs="h1"
      />
    </main>
  );
}