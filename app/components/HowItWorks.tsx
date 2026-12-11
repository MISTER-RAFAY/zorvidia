const steps = [
  {
    number: "01",
    title: "Research & Audit",
    description:
      "We study your website, niche and competitors to see where your backlink profile stands.",
  },
  {
    title: "Strategy",
    number: "02",
    description:
      "We pick the right sites, anchor texts and link types for your goals and budget.",
  },
  {
    number: "03",
    title: "Outreach & Publishing",
    description:
      "We reach out to site owners, get content approved and publish your links.",
  },
  {
    number: "04",
    title: "Reporting",
    description:
      "You get a clear report of every link built, so you always know what you paid for.",
  },
];

export default function HowItWorks() {
  return (
    <section id="about" className="scroll-mt-20 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">
          How We <span className="text-violet-500">Work</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-zinc-400">
          A simple, transparent process from the first call to the final report.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10"
            >
              <span className="text-3xl font-bold text-violet-500">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}