import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services | Zorvidia",
  description: "Explore Zorvidia's off-page SEO services: guest posting, niche edits, link building packages, digital PR and local SEO citations, all reported link by link.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main className="pt-6">
      <Services headingAs="h1" />
    </main>
  );
}