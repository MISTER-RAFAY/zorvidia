import Link from "next/link";
import FlipCard from "./FlipCard";

const services = [
  {
    title: "Guest Posting",
    slug: "guest-posting",
    color: "violet",
    description:
      "Get your content published on relevant, high-authority websites in your niche.",
    points: [
      "Articles written for sites in your niche",
      "Each site checked by hand for topic and traffic",
      "Link placed naturally inside the content",
      "Live URL listed in your report",
    ],
  },
  {
    title: "Niche Edits",
    slug: "niche-edits",
    color: "cyan",
    description:
      "Contextual links added to existing, already-indexed articles that get real traffic.",
    points: [
      "Links added to articles that already exist",
      "Pages chosen for topical relevance",
      "Natural anchor text, no over-optimizing",
      "Live URL listed in your report",
    ],
  },
  {
    title: "Link Building Packages",
    slug: "link-building-packages",
    color: "emerald",
    description:
      "Monthly backlink packages built to grow your authority steadily and safely.",
    points: [
      "Monthly plan with an agreed scope",
      "A healthy mix of link types and anchors",
      "Every link listed in your report",
      "Scale up or pause when you want",
    ],
  },
  {
    title: "Digital PR",
    slug: "digital-pr",
    color: "pink",
    description:
      "Earn media mentions and links from news sites and journalist requests.",
    points: [
      "Story angles and expert comments",
      "Outreach to journalists and editors",
      "Mentions tracked and reported",
      "Focus on credible, relevant publications",
    ],
  },
  {
    title: "Local SEO & Citations",
    slug: "local-seo-citations",
    color: "orange",
    description:
      "Consistent business listings that help you show up in local searches.",
    points: [
      "Listings on relevant business directories",
      "Consistent name, address and phone",
      "Duplicate listings checked",
      "Every listing URL reported",
    ],
  },
] as const;

export default function Services({
  headingAs: Heading = "h2",
}: {
  headingAs?: "h1" | "h2";
} = {}) {
  return (
    <section id="services" className="scroll-mt-20 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <Heading className="text-center text-3xl font-bold sm:text-4xl">
          Our <span className="text-gradient">Services</span>
        </Heading>
        <p className="mx-auto mt-4 max-w-2xl text-center text-zinc-400">
          Everything you need to build authority and rank higher on Google.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <FlipCard
              key={service.title}
              className="h-72"
              color={service.color}
              direction="horizontal"
              label={service.title}
              front={
                <div className="flex h-full flex-col">
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 text-zinc-400">{service.description}</p>
                  <span className="mt-auto text-xs text-violet-300">
                    Tap or click for details ↻
                  </span>
                </div>
              }
              back={
                <div className="flex h-full flex-col">
                  <p aria-hidden="true" className="text-lg font-semibold text-white">
                    {service.title}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-zinc-300">
                    {service.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="text-cyan-400">✓</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex gap-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex-1 rounded-full border border-white/20 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      Learn More
                    </Link>
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="flex-1 rounded-full lm-btn lm-solid px-4 py-2 text-center text-sm font-semibold text-white transition hover:scale-[1.03]"
                    >
                      Get a Quote
                    </Link>
                  </div>
                </div>
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}