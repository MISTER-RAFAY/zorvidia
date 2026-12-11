import Link from "next/link";
import { getAllPosts, formatDate } from "@/lib/blog";

export default function LatestPosts() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">
          From the <span className="text-gradient">Blog</span>
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-violet-500/50"
            >
              <p className="text-xs text-violet-300">{formatDate(post.date)}</p>
              <h3 className="mt-2 text-lg font-semibold">{post.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{post.description}</p>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/blog" className="text-sm font-medium text-violet-400 hover:text-violet-300">
            View all articles →
          </Link>
        </div>
      </div>
    </section>
  );
}