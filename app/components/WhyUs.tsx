const reasons = [
  {
    title: "Off-Page Specialists",
    description:
      "We do one thing: build authority through links. No scattered services, just focused work.",
  },
  {
    title: "White-Hat Only",
    description:
      "No link farms, no PBNs, no shortcuts that put your website at risk.",
  },
  {
    title: "Real Sites, Real Traffic",
    description:
      "We pick websites with genuine audiences and topical relevance, not just a high metric.",
  },
  {
    title: "Transparent Reporting",
    description:
      "Every link we build is listed in your report, so you always know what you paid for.",
  },
  {
    title: "Simple Communication",
    description:
      "Plain language, quick replies and no jargon. You talk to the people doing the work.",
  },
  {
    title: "Flexible Terms",
    description:
      "Start with a small project and scale up only when you are happy with the results.",
  },
];

export default function WhyUs() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">
          Why <span className="text-gradient">Zorvidia</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-zinc-400">
          Our promise is simple: honest work, clear reports and links that are
          safe for your website.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 font-bold text-zinc-950">
                ✓
              </span>
              <h3 className="mt-4 text-lg font-semibold">{reason.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}