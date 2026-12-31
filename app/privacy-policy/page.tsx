import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Zorvidia",
  description: "Read Zorvidia's privacy policy: what information our contact form and Google Analytics collect, how we use it, and the choices you have over your data.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold sm:text-5xl">Privacy Policy</h1>
        <p className="mt-2 text-sm text-zinc-500">Last updated: December 31, 2026</p>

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
            provider, an email delivery service that sends your enquiry to us,
            and Google Analytics (see &ldquo;Cookies and analytics&rdquo;
            below). These providers process data only to deliver their service.
          </p>

          <h2>Cookies and analytics</h2>
          <p>
            With your consent, we use Google Analytics 4, a web analytics
            service provided by
            Google, to understand how visitors use this website — for example
            which pages are visited and how people find us — so we can improve
            the site. Google Analytics collects information such as the pages
            you visit, your device and browser type, and your approximate
            location (such as city or country). It uses cookies (small text
            files stored in your browser, such as the &ldquo;_ga&rdquo; cookie)
            to recognise returning visitors and measure visits.
          </p>
          <p>
            We do not use advertising cookies on this website, and we do not
            sell your personal information. Analytics data is processed by
            Google as our service provider; how Google handles this data is
            described in the{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Privacy Policy
            </a>
            .
          </p>
          <p>
            Google Analytics only runs if you choose &ldquo;Accept&rdquo; on
            our cookie banner. If you choose &ldquo;Reject&rdquo;, it does not
            load. Your choice is stored in your browser so we do not ask on
            every visit, and you can change it any time with the
            &ldquo;Cookies&rdquo; button on this website.
          </p>
          <p>
            You can also block or delete cookies in your browser settings, or stop
            Google Analytics from collecting data about your visits by
            installing the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Analytics opt-out browser add-on
            </a>
            . Blocking cookies will not stop you from using this website or
            sending us an enquiry.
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