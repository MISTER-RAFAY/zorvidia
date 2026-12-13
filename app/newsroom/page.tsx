import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Newsroom | Zorvidia",
  robots: { index: false, follow: true },
};

export default function NewsroomPage() {
  return (
    <ComingSoon
      title="Newsroom"
      text="Company news and updates will appear here. For now, you can see how we work or request a free quote."
    />
  );
}
