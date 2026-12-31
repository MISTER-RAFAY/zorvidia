import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services | Zorvidia",
  description: "Guest posting, niche edits, link building, digital PR and local SEO.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main className="pt-6">
      <Services headingAs="h1" />
    </main>
  );
}