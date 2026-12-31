import type { Metadata } from "next";
import Link from "next/link";
import Avatar from "@/components/Avatar";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Meet the Founders | Zorvidia",
  description: "Meet the three founders behind Zorvidia, the off-page SEO agency where you talk directly to the people doing your guest posting and link building work.",
  alternates: { canonical: "/founders" },
};

export default function FoundersPage() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-center text-4xl font-bold sm:text-5xl">
          Meet the <span className="text-gradient">Founders</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-center text-zinc-400">
          You talk directly to the people doing the work.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {siteConfig.founders.map((f) => (
            <div
              key={f.slug}
              className="flex flex-col items-center rounded-2xl border border-white/10 bg-zinc-900/50 p-8 text-center backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:shadow-xl hover:shadow-white/5"
            >
              <Avatar size={140} src={f.photo} alt={f.name} />
              <h2 className="mt-5 text-xl font-semibold">{f.name}</h2>
              <p className="text-sm text-zinc-300">{f.role}</p>
              <p className="mt-3 text-sm text-zinc-400">{f.bio}</p>

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {f.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-300">
                    {t}
                  </span>
                ))}
              </div>

              <Link
                href={`/founders/${f.slug}`}
                className="lm-btn lm-solid mt-6 w-full"
              >
                Contact {f.name.split(" ")[0]}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}