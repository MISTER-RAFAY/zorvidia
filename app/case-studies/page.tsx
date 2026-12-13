import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Case Studies | Zorvidia",
  robots: { index: false, follow: true },
};

export default function CaseStudiesPage() {
  return (
    <ComingSoon
      title="Case Studies"
      text="We are a new agency, and we only publish results we can prove. Our first case study will appear here once a client project is complete."
    />
  );
}
