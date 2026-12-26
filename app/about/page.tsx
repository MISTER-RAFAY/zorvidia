import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Zorvidia",
  description: "Zorvidia is a focused off-page SEO agency building authority through safe, relevant links.",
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