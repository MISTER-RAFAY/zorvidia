import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions | Zorvidia",
  description: "The terms and conditions that apply when you use Zorvidia's website or hire our off-page SEO services, including scope, reporting and ranking expectations.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold sm:text-5xl">Terms &amp; Conditions</h1>
        <p className="mt-2 text-sm text-zinc-500">Last updated: December 10, 2026</p>

        <div className="prose-zv mt-8">
          <p>
            By using this website or hiring {siteConfig.name}, you agree to these
            terms.
          </p>

          <h2>Our services</h2>
          <p>
            We provide off-page SEO services such as guest posting, niche edits,
            link building, digital PR and local SEO citations. The scope, price
            and timeline of each project are agreed with you in writing before
            work starts.
          </p>

          <h2>No guarantee of rankings</h2>
          <p>
            Search engines decide rankings, and no one can control them. We
            commit to doing the agreed work carefully and reporting it honestly,
            but we do not guarantee specific rankings, traffic or revenue.
          </p>

          <h2>Your responsibilities</h2>
          <ul>
            <li>Give us accurate information about your website and goals</li>
            <li>Make sure you have the right to promote the content and pages you send us</li>
            <li>Pay for agreed work on the schedule we agree</li>
          </ul>

          <h2>Third-party websites</h2>
          <p>
            Links we build are placed on websites we do not own or control. We
            check sites carefully, but we cannot control what third parties do
            with their content after publication.
          </p>

          <h2>Reporting</h2>
          <p>
            We provide a report listing the work completed so you can see what
            was delivered.
          </p>

          <h2>Intellectual property</h2>
          <p>
            Content we write for you belongs to you once it has been paid for.
            The content and design of this website belong to {siteConfig.name}.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the extent allowed by law, {siteConfig.name} is not liable for
            indirect losses, loss of profit or changes in search rankings.
          </p>

          <h2>Ending a project</h2>
          <p>
            Either side may end a project by written notice. Work already
            completed remains payable.
          </p>

          <h2>Changes to these terms</h2>
          <p>
            We may update these terms. The date at the top shows the latest
            version.
          </p>

          <h2>Contact</h2>
          <p>
            Email us at{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </div>
      </div>
    </main>
  );
}