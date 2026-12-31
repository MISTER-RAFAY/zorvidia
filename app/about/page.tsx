import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Zorvidia",
  description: "About Zorvidia, a focused off-page SEO agency helping businesses build authority with safe, relevant guest posts, niche edits, digital PR and local SEO.",
  alternates: { canonical: "/about" },
};

const principles = [
  { title: "Focused", text: "We only do off-page SEO, so we can do it properly." },
  { title: "Honest", text: "No ranking guarantees and no invented numbers." },
  { title: "Careful", text: "Every site is checked by hand before we use it." },
  { title: "Transparent", text: "Every link is listed in your report." },
];

export default function AboutPage() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold sm:text-5xl">
          About <span className="text-gradient">Zorvidia</span>
        </h1>
        <p className="mt-6 text-lg text-zinc-400">
          Zorvidia is an off-page SEO agency. We help businesses build authority
          with guest posting, niche edits, link building, digital PR and local
          SEO, done in a way that is safe for your website and clear to follow.
        </p>
        <p className="mt-4 text-lg text-zinc-400">
          We started Zorvidia because too many businesses were paying for links
          without ever seeing where they went. So we keep things simple: every
          website is checked by hand for real traffic and topical relevance, we
          never use PBNs or link farms, and every link we build is listed in
          your report so you can open it and verify it yourself.
        </p>
        <p className="mt-4 text-lg text-zinc-400">
          Zorvidia is run by its three founders, and you talk directly to the
          people doing the work — no account managers, no jargon. We are a new
          agency and we are honest about that: no invented client logos, no
          ranking guarantees, and no numbers we cannot show you. Start with a
          small project, see the reporting for yourself, and scale up only
          when you are happy with the work.
        </p>

        <h2 className="mt-12 text-2xl font-bold">How we work</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-6 text-zinc-400">
          <li>
            <strong className="text-white">Research &amp; audit</strong> — we
            study your website, niche and competitors to see where your
            backlink profile stands.
          </li>
          <li>
            <strong className="text-white">Strategy</strong> — we pick the
            right sites, anchor texts and link types for your goals and budget.
          </li>
          <li>
            <strong className="text-white">Outreach &amp; publishing</strong>{" "}
            — we reach out to site owners, get content approved and publish
            your links.
          </li>
          <li>
            <strong className="text-white">Reporting</strong> — you get a
            clear report of every link built, so you always know what you
            paid for.
          </li>
        </ol>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title} className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6">
              <h2 className="text-lg font-semibold">{p.title}</h2>
              <p className="mt-2 text-sm text-zinc-400">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link href="/founders" className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold transition hover:bg-white/10">
            Meet the Founders
          </Link>
          <Link href="/contact" className="rounded-full lm-btn lm-solid px-6 py-3 font-semibold text-white transition hover:scale-105">
            Get a Free Quote
          </Link>
        </div>
      </div>
    </main>
  );
}