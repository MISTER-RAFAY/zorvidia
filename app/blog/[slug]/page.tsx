import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { getAllPosts, getPost, formatDate } from "@/lib/blog";
import { blogPostSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Zorvidia`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main className="px-6 py-20">
      <JsonLd data={blogPostSchema(post)} />
      <article className="mx-auto max-w-3xl">
        <Link href="/blog" className="text-sm text-violet-400 hover:text-violet-300">
          ← Back to blog
        </Link>
        <p className="mt-6 text-sm text-violet-300">
          {post.author && <>By {post.author} · </>}
          {formatDate(post.date)}
          {post.updated && post.updated !== post.date && (
            <> · Updated {formatDate(post.updated)}</>
          )}
        </p>
        <h1 className="mt-2 text-3xl font-bold sm:text-5xl">{post.title}</h1>
        <div
          className="prose-zv mt-8"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </article>
    </main>
  );
}