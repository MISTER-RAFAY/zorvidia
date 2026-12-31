import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Avatar from "@/components/Avatar";
import JsonLd from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { founderPageSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return siteConfig.founders.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const f = siteConfig.founders.find((x) => x.slug === slug);
  if (!f) return {};
  return {
    title: `${f.name} | Zorvidia`,
    description: `${f.name} is ${f.role === "Founder" ? "the founder" : "a co-founder"} of Zorvidia, our off-page SEO agency. Learn about their role, focus areas and how to contact them directly.`,
    alternates: { canonical: `/founders/${f.slug}` },
  };
}

export default async function FounderPage({ params }: Props) {
  const { slug } = await params;
  const f = siteConfig.founders.find((x) => x.slug === slug);
  if (!f) notFound();

  const email = f.email || siteConfig.email;

  return (
    <main className="px-6 py-16">
      <JsonLd data={founderPageSchema(f)} />
      <div className="mx-auto max-w-5xl">
        <Link href="/founders" className="text-sm text-zinc-400 hover:text-white">
          ← All founders
        </Link>

        <div className="mt-6 grid overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50 backdrop-blur md:grid-cols-[22rem_1fr]">
          {/* Left: profile */}
          <div className="flex flex-col items-center border-b border-white/10 bg-white/[0.03] p-8 text-center md:border-b-0 md:border-r">
            <Avatar size={176} src={f.photo} alt={f.name} />
            <h1 className="mt-6 text-xl font-semibold">{f.name}</h1>
            <p className="mt-1 text-sm font-medium text-zinc-200">{f.role}</p>
            <p className="text-sm text-zinc-500">{siteConfig.name}</p>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {f.tags.map((t) => (
                <span key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200">
                  {t}
                </span>
              ))}
            </div>

            <a href={`mailto:${email}`} className="mt-6 break-all text-sm font-medium text-zinc-200 hover:text-white">
              ✉ {email}
            </a>
            {f.linkedin && (
              <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="mt-2 text-sm text-zinc-400 hover:text-white">
                LinkedIn ↗
              </a>
            )}
          </div>

          {/* Right: note */}
          <div className="p-8 sm:p-10">
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-zinc-200">
              A note from the founder
            </span>

            <p className="mt-5 text-xl font-medium leading-relaxed tracking-tight text-white">
              “{f.quote || f.bio}”
            </p>

            <ul className="mt-8 space-y-5">
              {f.points.map((p) => (
                <li key={p.title} className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15 text-[11px] text-white">
                    ✓
                  </span>
                  <div>
                    <p className="font-semibold">{p.title}</p>
                    <p className="text-sm text-zinc-400">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link href={`/contact?founder=${f.slug}`} className="lm-btn lm-solid lm-hero">
                Send a message to {f.name.split(" ")[0]}
              </Link>
              <Link href="/founders" className="lm-btn lm-ghost lm-hero">
                Meet the others
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-zinc-900/50 p-8 backdrop-blur">
          <h2 className="text-xl font-bold">Explore Zorvidia</h2>
          <p className="mt-2 text-sm text-zinc-400">
            See how {f.name.split(" ")[0]} and the team can help your website
            build authority.
          </p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {[
              ["Guest Posting", "/services/guest-posting"],
              ["Niche Edits", "/services/niche-edits"],
              ["Link Building Packages", "/services/link-building-packages"],
              ["Digital PR", "/services/digital-pr"],
              ["Local SEO & Citations", "/services/local-seo-citations"],
              ["All Services", "/services"],
              ["What Is Off-Page SEO?", "/blog/what-is-off-page-seo"],
              ["Blog", "/blog"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-block rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/10"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
