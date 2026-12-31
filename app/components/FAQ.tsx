import FlipCard from "@/components/FlipCard";

export const faqs = [
  {
    question: "How long does it take to see results?",
    color: "violet",
    answer:
      "Links usually take a few weeks to be crawled and counted by Google. After that, ranking changes often show up gradually over 3 to 6 months. The exact timeline depends on three things: how competitive your keywords are, how strong your website is today, and how consistently links are built. Small improvements can appear earlier, but SEO is a steady process and not an overnight switch.",
  },
  {
    question: "Do you guarantee rankings?",
    color: "cyan",
    answer:
      "No, and be careful with anyone who does. Google decides rankings using hundreds of signals, and no agency controls them. What we do commit to is the work itself: relevant, safe links built the right way, from sites we check by hand, with a clear report of every single link. If something is unclear at any point, you can ask and we will explain it plainly.",
  },
  {
    question: "What kind of websites will my links come from?",
    color: "emerald",
    answer:
      "We choose websites with real audiences and a topic related to yours. Before using any site we check it by hand: Does it publish genuine content? Does it get real traffic? Does it look spammy or full of unrelated links? We avoid link farms and private blog networks, because they may look cheap and fast but can put your website at risk.",
  },
  {
    question: "How will I know what you did?",
    color: "pink",
    answer:
      "You receive a clear report listing every link we built. For each one it shows the website, the live URL of the page, the page on your site it points to, the anchor text used and the date it went live. This means you can open each link yourself and verify it, so you always know exactly what you paid for.",
  },
  {
    question: "Do I have to sign a long contract?",
    color: "orange",
    answer:
      "No. You can begin with a small project to see how we work and the quality we deliver. If you are happy, you can scale up or move to a monthly plan. There is no pressure to commit to a long lock-in period, and the scope and price of each project are agreed with you in writing before we start.",
  },
  {
    question: "What do you need from me to get started?",
    color: "blue",
    answer:
      "Just a few basics: your website address, the pages you most want to rank, your target keywords if you have them, and a short description of your goals and budget. If you are not sure about some of these, that is fine. Send us the form and we will review your website and suggest a plan and a quote.",
  },
] as const;

export default function FAQ({
  headingAs: Heading = "h2",
}: {
  headingAs?: "h1" | "h2";
} = {}) {
  return (
    <section id="faq" className="scroll-mt-20 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <Heading className="text-center text-3xl font-bold sm:text-4xl">
          Frequently Asked <span className="text-gradient">Questions</span>
        </Heading>
        <p className="mx-auto mt-4 max-w-xl text-center text-zinc-400">
          Tap, click or use the flip button on a question to read the full answer.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {faqs.map((faq) => (
            <FlipCard
              key={faq.question}
              color={faq.color}
              className="h-56"
              label={faq.question}
              front={
                <div className="flex h-full flex-col justify-between">
                  <h3 className="text-lg font-semibold">{faq.question}</h3>
                  <span className="text-xs text-violet-300">
                    Tap or click for the answer ↻
                  </span>
                </div>
              }
              back={
                <div className="h-full overflow-y-auto pr-1">
                  <p className="text-sm leading-relaxed text-zinc-100">
                    {faq.answer}
                  </p>
                </div>
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}