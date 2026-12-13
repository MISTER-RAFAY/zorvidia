import Link from "next/link";

export default function ComingSoon({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
      <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-zinc-300">
        Coming soon
      </span>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 text-zinc-400">{text}</p>
      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Link href="/services" className="lm-btn lm-hero lm-solid">
          View Services
        </Link>
        <Link href="/contact" className="lm-btn lm-hero lm-ghost">
          Get a Free Quote
        </Link>
      </div>
    </main>
  );
}
