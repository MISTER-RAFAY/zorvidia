import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Speaking | Zorvidia",
  robots: { index: false, follow: true },
};

export default function SpeakingPage() {
  return (
    <ComingSoon
      title="Speaking"
      text="We are not booking talks or events yet. If you would like to invite one of our founders, send us a message."
    />
  );
}
