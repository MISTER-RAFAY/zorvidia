"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

const serviceOptions = [
  "Guest Posting",
  "Niche Edits",
  "Link Building Packages",
  "Digital PR",
  "Local SEO & Citations",
];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-3 text-white placeholder-zinc-500 outline-none transition focus:border-violet-500";

export default function Contact({
  founder,
  founderName,
  defaultService,
  headingAs: Heading = "h2",
}: {
  founder?: string;
  founderName?: string;
  defaultService?: string;
  headingAs?: "h1" | "h2";
}) {
  const selectedService =
    defaultService && serviceOptions.includes(defaultService)
      ? defaultService
      : "Other";
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [startedAt] = useState(() => Date.now());

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt }),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <Heading className="text-center text-3xl font-bold sm:text-4xl">
          Get Your <span className="text-gradient">Free Quote</span>
        </Heading>
        <p className="mx-auto mt-4 max-w-xl text-center text-zinc-400">
          Tell us about your website and goals. We usually reply within{" "}
          {siteConfig.replyTime} with a plan and a quote.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-4 rounded-2xl border border-white/10 bg-zinc-900/50 p-6 backdrop-blur sm:p-8"
        >
          <input type="hidden" name="founder" value={founder ?? ""} />
          <input
            name="company"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          {founderName && (
            <>
              <p className="rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-3 text-sm text-violet-200">
                You are contacting <strong className="text-white">{founderName}</strong>{" "}
                directly.
              </p>
            </>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-zinc-300">
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                required
                autoComplete="name"
                placeholder="Your name"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-zinc-300">
                Email address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="Email address"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-website" className="mb-1.5 block text-sm font-medium text-zinc-300">
              Your website (optional)
            </label>
            <input
              id="contact-website"
              name="website"
              inputMode="url"
              autoComplete="url"
              placeholder="https://yourwebsite.com"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-service" className="mb-1.5 block text-sm font-medium text-zinc-300">
              Service you are interested in
            </label>
            <select
              id="contact-service"
              name="service"
              defaultValue={selectedService}
              className={`${inputClass} [color-scheme:dark]`}
            >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
              <option value="Other">Not sure yet</option>
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-zinc-300">
              Tell us about your goals
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              placeholder="Tell us about your goals"
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-full lm-btn lm-solid px-8 py-3.5 font-semibold text-white transition hover:scale-[1.02] disabled:opacity-60"
          >
            {status === "loading" ? "Sending..." : "Send Request"}
          </button>

          {status === "success" && (
            <p className="text-center text-emerald-400">
              Thank you! We received your request and usually reply within {siteConfig.replyTime}.
            </p>
          )}
          <p className="text-center text-xs text-zinc-500">
            We only use your details to reply to this enquiry. See our{" "}
            <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-white">
              Privacy Policy
            </Link>
            .
          </p>
          {status === "error" && (
            <p className="text-center text-red-400">
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}