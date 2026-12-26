import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Zorvidia",
  description: "How Zorvidia collects and uses your information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold sm:text-5xl">Privacy Policy</h1>
        <p className="mt-2 text-sm text-zinc-500">Last updated: December 10, 2026</p>

        <div className="prose-zv mt-8">
          <p>
            This policy explains what information {siteConfig.name} collects
            through this website and how we use it.
          </p>

          <h2>Information we collect</h2>
          <p>
            When you use our contact form we collect the details you enter: your
            name, email address, website address (optional), the service you are
            interested in and your message. We do not ask for payment details on
            this website.
          </p>

          <h2>How we use it</h2>
          <ul>
            <li>To reply to your enquiry and send you a quote</li>
            <li>To provide the services you ask for</li>
            <li>To keep basic business records</li>
          </ul>
          <p>We do not sell your information.</p>

          <h2>Service providers</h2>
          <p>
            We use third-party services to run this website, such as a hosting
            provider and an email delivery service that sends your enquiry to us.
            These providers process data only to deliver their service.
          </p>

          <h2>Cookies and analytics</h2>
          <p>
            This website does not currently use advertising cookies. If we add
            analytics in the future, we will update this page.
          </p>

          <h2>How long we keep your data</h2>
          <p>
            We keep enquiries for as long as needed to respond to you and for our
            business records, then delete them.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us to access, correct or delete the information you sent
            us by emailing{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this policy from time to time. The date at the top
            shows when it was last changed.
          </p>

          <h2>Contact</h2>
          <p>
            Questions? Email us at{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </div>
      </div>
    </main>
  );
}