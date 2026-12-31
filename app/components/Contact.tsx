"use client";

import { useState } from "react";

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
          Tell us about your website and goals. We will get back to you with a
          plan and a quote.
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
            <input
              name="name"
              required
              placeholder="Your name"
              className={inputClass}
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Email address"
              className={inputClass}
            />
          </div>

          <input
            name="website"
            placeholder="Your website (optional)"
            className={inputClass}
          />

          <select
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

          <textarea
            name="message"
            required
            rows={5}
            placeholder="Tell us about your goals"
            className={inputClass}
          />

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-full lm-btn lm-solid px-8 py-3.5 font-semibold text-white transition hover:scale-[1.02] disabled:opacity-60"
          >
            {status === "loading" ? "Sending..." : "Send Request"}
          </button>

          {status === "success" && (
            <p className="text-center text-emerald-400">
              Thank you! We received your request and will reply soon.
            </p>
          )}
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