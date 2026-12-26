import type { Metadata } from "next";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "FAQ | Zorvidia",
  description: "Answers to the questions clients ask us most about off-page SEO.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <main className="pt-6">
      <FAQ />
    </main>
  );
}