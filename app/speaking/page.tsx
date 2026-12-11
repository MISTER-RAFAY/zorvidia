import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Speaking | Zorvidia",
  description: "Invite Zorvidia to talk about off-page SEO and link building.",
};

const topics = [
  "Link building basics for small businesses",
  "How to judge whether a website is worth a link",
  "Off-page SEO mistakes to avoid",
];

export default function SpeakingPage() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-center text-4xl font-bold sm:text-5xl">
          <span className="text-gradient">Speaking</span>
        </h1>
        <p className="mt-4 text-center text-zinc-400">
          Running a podcast, webinar, workshop or community event? We are happy
          to talk about off-page SEO.
        </p>

        <div className="mt-10 rounded-2xl border border-white/10 bg-zinc-900/50 p-6">
          <h2 className="text-lg font-semibold">Example topics</h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-300">
            {topics.map((t) => (
              <li key={t} className="flex gap-2">
                <span className="text-cyan-400">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 text-center">
          <Link href="/contact" className="rounded-full lm-btn lm-solid px-8 py-3 font-semibold text-white transition hover:scale-105">
            Invite us
          </Link>
        </div>
      </div>
    </main>
  );
}