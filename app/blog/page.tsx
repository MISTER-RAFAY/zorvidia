import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, formatDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Zorvidia",
  description: "Practical off-page SEO guides from Zorvidia, written in plain language: guest posting, link building, niche edits, digital PR and local SEO explained simply.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-center text-4xl font-bold sm:text-5xl">
          The <span className="text-gradient">Blog</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-center text-zinc-400">
          Practical off-page SEO guides, written in plain language.
        </p>

        {posts.length === 0 ? (
          <p className="mt-12 text-center text-zinc-500">
            Our first articles are coming soon.
          </p>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10"
              >
                <p className="text-xs text-violet-300">{formatDate(post.date)}</p>
                <h2 className="mt-2 text-xl font-semibold">{post.title}</h2>
                <p className="mt-3 text-sm text-zinc-400">{post.description}</p>
                <span className="mt-4 inline-block text-sm font-medium text-violet-400">
                  Read article →
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}