export type Service = {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  included: string[];
  process: { title: string; text: string }[];
  standards: string[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "guest-posting",
    name: "Guest Posting",
    title: "Guest Posting Service | Zorvidia",
    description:
      "Guest posting on relevant, hand-checked websites in your niche, with natural in-content links and a clear live-URL report.",
    intro:
      "Guest posting means publishing a useful article on a real website in or near your niche, with a natural link back to a relevant page on your site. Done carefully, it builds topical authority and sends referral visitors who are already interested in your subject.",
    included: [
      "Prospecting websites that match your niche and audience",
      "Hand-checking each site for topic, real traffic signals and editorial quality",
      "Article topics agreed with you before writing starts",
      "Content written for the host site's readers, not stuffed with keywords",
      "A natural, in-content link to the page you want to strengthen",
      "Outreach, follow-up and publication handled for you",
    ],
    process: [
      { title: "Understand your site", text: "We look at your website, your target pages and the topics you want to be known for." },
      { title: "Shortlist websites", text: "We find relevant sites and check each one by hand before it makes the list." },
      { title: "Agree topics", text: "You approve the article angles, so nothing is published that does not fit your brand." },
      { title: "Write and publish", text: "We write the article, place the link naturally inside it and manage the editor relationship." },
      { title: "Report", text: "You receive the live URL for every placement so you can open and verify each one." },
    ],
    standards: [
      "No PBNs, link farms or sites built only to sell links",
      "Relevance first: the host site's audience must make sense for your business",
      "Natural anchor text, varied and never over-optimized",
      "We would rather place fewer links on real sites than many on weak ones",
    ],
    deliverables: [
      "A report listing every live guest post URL",
      "The target page and anchor text used for each link",
      "Notes on each host site so you can see why it was chosen",
    ],
    faqs: [
      { q: "Can I approve websites before you publish?", a: "Yes. We can share the shortlist and topics for your approval before anything goes live." },
      { q: "Do you guarantee rankings?", a: "No honest agency can. We guarantee careful site selection, natural placement and clear reporting; rankings also depend on your site, content and competition." },
      { q: "How do I get started?", a: "Request a free quote and tell us your website and goals. We reply with a plan and a quote before any work begins." },
    ],
  },
  {
    slug: "niche-edits",
    name: "Niche Edits",
    title: "Niche Edits & Link Insertions | Zorvidia",
    description:
      "Contextual link insertions into existing, already-indexed articles on relevant websites, with natural anchors and live-URL reporting.",
    intro:
      "A niche edit adds your link into an article that already exists and is already indexed on a relevant website. Because the page is established, the link sits in real context instead of a brand-new post created only for you.",
    included: [
      "Finding existing articles closely related to your target page",
      "Checking the host site and page by hand for relevance and quality",
      "A sentence-level edit so your link reads naturally in context",
      "Sensible anchor text that fits the surrounding paragraph",
      "Outreach to the site owner or editor handled for you",
      "Verification that the link is live after publication",
    ],
    process: [
      { title: "Pick target pages", text: "We agree which pages on your site need support and what topics they cover." },
      { title: "Find matching articles", text: "We search for existing, indexed content where your link genuinely adds value." },
      { title: "Vet each placement", text: "Every site and page is checked by hand; weak or irrelevant pages are rejected." },
      { title: "Insert the link", text: "The edit is written to match the article's tone, with natural anchor text." },
      { title: "Report", text: "You receive each live URL with its anchor text and target page." },
    ],
    standards: [
      "Only pages that are already indexed and topically relevant",
      "No PBNs, link farms or hacked placements",
      "Edits must improve or at least not harm the original article",
      "Anchor text stays natural and varied across placements",
    ],
    deliverables: [
      "A report listing every live niche-edit URL",
      "The anchor text and target page used for each insertion",
      "Notes explaining why each page was a good topical match",
    ],
    faqs: [
      { q: "How is a niche edit different from a guest post?", a: "A guest post is a new article written for a site. A niche edit places your link inside an article that already exists and is indexed." },
      { q: "Will the link stay live?", a: "We work with real site owners and check placements after they go live. If a link ever drops, tell us and we will look into it." },
      { q: "How do I get started?", a: "Request a free quote with your website and the pages you want to strengthen, and we will reply with a plan and a quote." },
    ],
  },
  {
    slug: "link-building-packages",
    name: "Link Building Packages",
    title: "Link Building Packages | Zorvidia",
    description:
      "A steady monthly link building plan mixing guest posts and niche edits, with agreed scope, natural anchors and transparent reporting.",
    intro:
      "Authority grows steadily, not in one burst. Our link building packages combine guest posting and niche edits into an agreed monthly scope, so your backlink profile grows at a natural pace with a healthy mix of link types.",
    included: [
      "A monthly scope agreed with you before work starts",
      "A mix of guest posts and niche edits, matched to your goals",
      "Target-page and anchor-text planning to keep your profile natural",
      "Every website checked by hand for relevance and quality",
      "Steady pacing instead of unnatural spikes",
      "Flexibility to scale up, scale down or pause",
    ],
    process: [
      { title: "Review your profile", text: "We look at your current backlinks, target pages and competitors' authority level." },
      { title: "Agree the scope", text: "Together we set the monthly mix and the pages to support. No surprises later." },
      { title: "Build the links", text: "Guest posts and niche edits are placed gradually through the month." },
      { title: "Report every link", text: "Each live URL, anchor text and target page is listed for you to verify." },
      { title: "Review and adjust", text: "We adjust the mix based on what is working and what your site needs next." },
    ],
    standards: [
      "White-hat methods only: no PBNs, link farms or automated blasts",
      "Natural anchor distribution across brand, topical and URL anchors",
      "Relevant sites with real audiences, checked by hand",
      "No ranking promises; honest expectations and clear reporting instead",
    ],
    deliverables: [
      "A monthly report of every live link built",
      "Anchor text and target page for each placement",
      "A short summary of what was done and what we suggest next",
    ],
    faqs: [
      { q: "What is included each month?", a: "The exact mix is agreed with you in advance based on your site and goals, and confirmed in your quote before work begins." },
      { q: "Can I pause or cancel?", a: "Yes. Terms are flexible: start small, scale up when you are happy, or pause when you need to." },
      { q: "How do I get started?", a: "Request a free quote and tell us about your website. We reply with a suggested scope and a quote." },
    ],
  },
  {
    slug: "digital-pr",
    name: "Digital PR",
    title: "Digital PR Service | Zorvidia",
    description:
      "Digital PR outreach for credible media mentions and links: story angles, expert comments and journalist outreach, tracked and reported.",
    intro:
      "Digital PR earns mentions and links from publications because you have something worth quoting: an expert view, useful data or a story angle journalists actually want. It builds brand authority that ordinary link building cannot.",
    included: [
      "Finding story angles and expert-comment opportunities in your niche",
      "Monitoring journalist requests that match your expertise",
      "Writing clear, quotable responses in your voice",
      "Outreach to relevant journalists and editors",
      "Tracking every mention and link earned",
      "Reporting coverage with live URLs you can verify",
    ],
    process: [
      { title: "Find your angles", text: "We learn your expertise and identify topics where your voice adds value." },
      { title: "Watch for opportunities", text: "We monitor journalist requests and relevant news hooks in your industry." },
      { title: "Pitch and respond", text: "We draft expert comments and pitches, and send them to the right journalists." },
      { title: "Follow up", text: "Polite follow-ups keep your pitch visible without spamming anyone." },
      { title: "Report coverage", text: "Every mention and link is tracked and reported with its live URL." },
    ],
    standards: [
      "Credible, relevant publications only; no fake news sites",
      "Real expertise in every quote, nothing invented on your behalf",
      "You approve angles that use your name before they are pitched",
      "Honest expectations: coverage is earned, never guaranteed",
    ],
    deliverables: [
      "A report of every mention and link earned, with live URLs",
      "A summary of pitches sent and responses received",
      "Suggestions for angles to pursue next",
    ],
    faqs: [
      { q: "Do I need to be a known expert?", a: "No. If you know your industry, we can find angles and journalist requests where your practical experience is exactly what they need." },
      { q: "Is coverage guaranteed?", a: "No. Journalists decide what to publish. We guarantee relevant pitching, quality responses and transparent reporting of everything sent and earned." },
      { q: "How do I get started?", a: "Request a free quote and tell us about your business and expertise. We reply with a plan and a quote." },
    ],
  },
  {
    slug: "local-seo-citations",
    name: "Local SEO & Citations",
    title: "Local SEO & Citations | Zorvidia",
    description:
      "Consistent local business listings and citations that help customers find you in local search, with every listing URL reported.",
    intro:
      "When someone nearby searches for what you offer, consistent business listings help search engines trust your details and show you in local results. We build and clean up citations so your name, address and phone number match everywhere.",
    included: [
      "Listings on relevant business directories for your area and industry",
      "Consistent name, address and phone number across every listing",
      "Checking for duplicate or outdated listings that confuse search engines",
      "Category and description setup that matches what you actually do",
      "Citation building paced naturally, not blasted in one day",
      "Every live listing URL reported back to you",
    ],
    process: [
      { title: "Audit your listings", text: "We check where your business already appears and where details conflict." },
      { title: "Fix the basics", text: "We agree the exact name, address, phone and categories to use everywhere." },
      { title: "Build citations", text: "New listings are created on relevant directories with consistent details." },
      { title: "Clean duplicates", text: "Duplicate or wrong listings are flagged and corrected where possible." },
      { title: "Report", text: "You receive the live URL of every listing so you can verify each one." },
    ],
    standards: [
      "Only directories that are relevant to your location or industry",
      "One consistent set of business details, no variations that split trust",
      "No fake reviews, fake locations or keyword-stuffed business names",
      "Listings you can log into and own, not locked to an agency account",
    ],
    deliverables: [
      "A report listing every citation URL created or cleaned",
      "Notes on duplicates or errors found during the audit",
      "The exact business details used, for your own records",
    ],
    faqs: [
      { q: "I already have some listings. Can you still help?", a: "Yes. We audit what exists, fix inconsistencies and duplicates, then add the relevant directories you are missing." },
      { q: "Will this put me first on Google Maps?", a: "Citations are one part of local visibility, alongside reviews, your Google Business Profile and your website. We will be honest about what citations alone can do." },
      { q: "How do I get started?", a: "Request a free quote with your business name, location and website, and we will reply with a plan and a quote." },
    ],
  },
];

export function getService(slug: string): Service {
  const service = services.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}
