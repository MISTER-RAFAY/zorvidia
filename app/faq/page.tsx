import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import FAQ, { faqs } from "@/components/FAQ";
import { faqPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "FAQ | Zorvidia",
  description: "Answers to common questions about Zorvidia's off-page SEO: how guest posting and link building work, what reporting you get, timelines and how to start.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <main className="pt-6">
      <JsonLd data={faqPageSchema(faqs)} />
      <FAQ headingAs="h1" />
    </main>
  );
}