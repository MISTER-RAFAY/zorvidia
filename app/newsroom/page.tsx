import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Newsroom | Zorvidia",
  description: "Company updates and announcements from Zorvidia.",
};

export default function NewsroomPage() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">
          News<span className="text-gradient">room</span>
        </h1>
        <p className="mt-4 text-zinc-400">
          Company announcements will appear here. Nothing to report yet. In the
          meantime, our SEO guides are on the blog.
        </p>
        <Link href="/blog" className="mt-8 inline-block rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold transition hover:bg-white/10">
          Read the blog
        </Link>
      </div>
    </main>
  );
}