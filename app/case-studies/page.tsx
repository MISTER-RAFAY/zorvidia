import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case Studies | Zorvidia",
  description: "How Zorvidia documents and reports link building work, and how our case studies will be published.",
};

const sections = [
  { title: "The starting point", text: "Where the website stood: traffic, rankings and backlink profile before we began." },
  { title: "What we did", text: "The strategy, the types of sites we chose and the links we built." },
  { title: "The links", text: "A full list of live links with the page each one points to." },
  { title: "The results", text: "Real numbers from Search Console and analytics, shown as they are." },
];

const sampleRows = [
  { site: "example-blog-one.com", type: "Guest Post", target: "/services/seo", date: "2026-01-12", status: "Live" },
  { site: "example-news-two.com", type: "Niche Edit", target: "/blog/link-guide", date: "2026-01-18", status: "Live" },
  { site: "example-site-three.com", type: "Guest Post", target: "/", date: "2026-01-25", status: "Pending" },
];

export default function CaseStudiesPage() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-center text-4xl font-bold sm:text-5xl">
          Case <span className="text-gradient">Studies</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-zinc-400">
          Zorvidia is a new agency, so we will not show invented results. Our
          first case studies will be published here, with the client&apos;s
          permission, as soon as there are real numbers to share.
        </p>

        <h2 className="mt-16 text-2xl font-bold">What every case study will include</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {sections.map((s, i) => (
            <div key={s.title} className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6 backdrop-blur">
              <span className="text-2xl font-bold text-gradient">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{s.text}</p>
            </div>
          ))}
        </div>

        <section id="reporting" className="mt-20 scroll-mt-24">
          <h2 className="text-2xl font-bold">How we report</h2>
          <p className="mt-2 text-zinc-400">
            This is a <strong className="text-white">sample layout only</strong> with
            made-up example data, to show the kind of report clients receive.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-zinc-900/50">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-white/10 text-zinc-400">
                <tr>
                  <th className="p-4">Website</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Points to</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {sampleRows.map((r) => (
                  <tr key={r.site} className="border-b border-white/5 last:border-0">
                    <td className="p-4">{r.site}</td>
                    <td className="p-4 text-zinc-300">{r.type}</td>
                    <td className="p-4 text-zinc-300">{r.target}</td>
                    <td className="p-4 text-zinc-300">{r.date}</td>
                    <td className="p-4 text-cyan-300">{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-zinc-500">Sample data. Not a real client.</p>
        </section>

        <div className="mt-16 rounded-2xl border border-violet-500/30 bg-gradient-to-br from-violet-500/10 to-cyan-500/5 p-8 text-center">
          <h2 className="text-2xl font-bold">Want to be one of our first case studies?</h2>
          <p className="mx-auto mt-3 max-w-xl text-zinc-400">
            Tell us about your website and we will work out a plan together.
          </p>
          <Link href="/contact" className="mt-6 inline-block rounded-full lm-btn lm-solid px-8 py-3 font-semibold text-white transition hover:scale-105">
            Get a Free Quote
          </Link>
        </div>
      </div>
    </main>
  );
}