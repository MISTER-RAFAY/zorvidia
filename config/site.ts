export const siteConfig = {
  name: "Zorvidia",
  tagline: "Build Authority. Win Google.",
  description:
    "Off-page SEO agency: guest posting, niche edits, link building, digital PR and local SEO.",
  email: "misterrafay@zorvidia.net",
  founders: [
    {
      slug: "rafya",
      name: "Malik Rafay",
      role: "Founder",
      bio: "Founder of Zorvidia, focused on off-page SEO and link building.",
      email: "misterrafay@zorvidia.net",
      linkedin: "",
      photo: "/founders/Rafay.jpg",
      tags: ["Link Building", "Guest Posting", "Strategy"],
      quote:
        "I started Zorvidia because too many businesses were paying for links without ever seeing where they went. When you work with us, I am personally involved in your project, from the first look at your website to the final report of every link we built.",
      points: [
        {
          title: "Hands-on in every project",
          text: "The person who plans your link building is involved in the work, not just the sales call.",
        },
        {
          title: "Transparent communication",
          text: "You always know what was published, where it went live and which page it points to.",
        },
        {
          title: "Careful, white-hat work",
          text: "Every website is checked by hand, and we never use PBNs or link farms.",
        },
      ],
    },
    {
      slug: "malik-ahmad",
      name: "Malik Ahmad",
      role: "Co-Founder",
      bio: "Co-founder of Zorvidia.",
      email: "mr.ahmad@zorvidia.net",
      linkedin: "",
      photo: "/founders/Ahmad.jpg",
      tags: ["Digital PR", "Outreach"],
      quote:
        "I joined Zorvidia to make link building simple to understand. You should never have to guess what you paid for, so I make sure every piece of work is explained in plain language.",
      points: [
        {
          title: "Plain-language updates",
          text: "No jargon. You get clear answers and quick replies.",
        },
        {
          title: "Relevant sites only",
          text: "We pick websites with real audiences and a topic related to yours.",
        },
        {
          title: "A report you can verify",
          text: "Every link is listed, so you can open each one yourself.",
        },
      ],
    },
    {
      slug: "ali-hassan",
      name: "Ali Hassan",
      role: "Co-Founder",
      bio: "Co-founder of Zorvidia.",
      email: "ali.hassan@zorvidia.net",
      linkedin: "",
      photo: "/founders/Ali.jpg",
      tags: ["Local SEO", "Citations"],
      quote:
        "I care about the details that are easy to miss: consistent listings, clean anchor text and sites that are safe to be associated with. Small things done properly are what make results last.",
      points: [
        {
          title: "Attention to detail",
          text: "Every listing and link is checked before it goes into your report.",
        },
        {
          title: "Honest expectations",
          text: "We do not promise rankings. We promise careful work and clear reporting.",
        },
        {
          title: "Flexible terms",
          text: "Start small and scale up only when you are happy with the work.",
        },
      ],
    },
  ] as {
    slug: string;
    name: string;
    role: string;
    bio: string;
    email: string;
    linkedin: string;
    photo: string;
    tags: string[];
    quote: string;
    points: { title: string; text: string }[];
  }[],
  // Jab social accounts ban jayein tab yahan add karna. Khali ho to footer mein kuch nahi dikhega.
  socials: {
    facebook: "",   // jaise "https://facebook.com/zorvidia"
    instagram: "",  // jaise "https://instagram.com/zorvidia"
    x: "",          // jaise "https://x.com/zorvidia"
    whatsapp: "",   // sirf number, country code ke saath, + ke bagair: "923001234567"
  },
};