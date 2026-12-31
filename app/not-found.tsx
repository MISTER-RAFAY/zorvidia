import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Zorvidia",
  description:
    "The page you are looking for could not be found on Zorvidia. Browse our off-page SEO services or contact us for a free quote instead.",
};

export default function NotFound() {
  return (
    <main className="px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-violet-400">
          404
        </p>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
          Page <span className="text-gradient">Not Found</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-zinc-400">
          The page you are looking for does not exist or may have moved. Try
          one of these instead:
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-full lm-btn lm-solid px-6 py-3 font-semibold text-white transition hover:scale-105"
          >
            Back to Home
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold transition hover:bg-white/10"
          >
            Our Services
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold transition hover:bg-white/10"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </main>
  );
}
