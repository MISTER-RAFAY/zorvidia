import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import FAQ, { faqs } from "@/components/FAQ";
import { faqPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "FAQ | Zorvidia",
  description: "Answers to the questions clients ask us most about off-page SEO.",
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