import Link from "next/link";
import JsonLd from "./JsonLd";
import { services, type Service } from "@/lib/services";
import { servicePageSchema } from "@/lib/schema";

export default function ServicePage({ service }: { service: Service }) {
  const others = services.filter((s) => s.slug !== service.slug);
  const quoteHref = `/contact?service=${encodeURIComponent(service.name)}`;

  return (
    <main className="px-6 py-20">
      <JsonLd data={servicePageSchema(service)} />
      <div className="mx-auto max-w-4xl">
        <p className="text-sm text-zinc-500">
          <Link href="/services" className="transition hover:text-white">
            Services
          </Link>{" "}
          / {service.name}
        </p>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
          {service.name}
        </h1>
        <p className="mt-6 text-lg text-zinc-400">{service.intro}</p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href={quoteHref}
            className="rounded-full lm-btn lm-solid px-6 py-3 font-semibold text-white transition hover:scale-105"
          >
            Get a Free Quote
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold transition hover:bg-white/10"
          >
            All Services
          </Link>
        </div>

        <h2 className="mt-16 text-2xl font-bold sm:text-3xl">
          What&apos;s <span className="text-gradient">included</span>
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {service.included.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-2xl border border-white/10 bg-zinc-900/50 p-5 text-sm text-zinc-300"
            >
              <span className="text-cyan-400">✓</span>
              {item}
            </li>
          ))}
        </ul>

        <h2 className="mt-16 text-2xl font-bold sm:text-3xl">
          How it <span className="text-gradient">works</span>
        </h2>
        <ol className="mt-6 space-y-4">
          {service.process.map((step, i) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-2xl border border-white/10 bg-zinc-900/50 p-5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-sm font-bold text-violet-300">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-zinc-400">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6">
            <h2 className="text-xl font-bold">Our quality standards</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
              {service.standards.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-cyan-400">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6">
            <h2 className="text-xl font-bold">What you receive</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-cyan-400">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="mt-16 text-2xl font-bold sm:text-3xl">
          Common <span className="text-gradient">questions</span>
        </h2>
        <div className="mt-6 space-y-4">
          {service.faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6"
            >
              <h3 className="font-semibold">{faq.q}</h3>
              <p className="mt-2 text-sm text-zinc-400">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-violet-500/30 bg-violet-500/10 p-8 text-center">
          <h2 className="text-2xl font-bold">
            Ready to talk about {service.name.toLowerCase()}?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-zinc-300">
            Tell us about your website and goals. The quote is free, and we
            will explain the plan in plain language before any work begins.
          </p>
          <Link
            href={quoteHref}
            className="mt-6 inline-block rounded-full lm-btn lm-solid px-8 py-3.5 font-semibold text-white transition hover:scale-105"
          >
            Get Your Free Quote
          </Link>
        </div>

        <h2 className="mt-16 text-xl font-bold">Explore other services</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {others.map((other) => (
            <li key={other.slug}>
              <Link
                href={`/services/${other.slug}`}
                className="inline-block rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/10"
              >
                {other.name}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/blog/what-is-off-page-seo"
              className="inline-block rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/10"
            >
              What Is Off-Page SEO?
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
