import Link from "next/link";
import Logo from "@/components/Logo";
import { siteConfig } from "@/config/site";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Guest Posting", href: "/services/guest-posting" },
      { label: "Niche Edits", href: "/services/niche-edits" },
      { label: "Link Building Packages", href: "/services/link-building-packages" },
      { label: "Digital PR", href: "/services/digital-pr" },
      { label: "Local SEO & Citations", href: "/services/local-seo-citations" },
    ],
    more: { label: "All Services", href: "/services" },
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
    ],
    more: { label: "All Articles", href: "/blog" },
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Meet the Founders", href: "/founders" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const iconClass = "h-[18px] w-[18px]";

const icons = {
  facebook: (
    <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
      <path d="M14 8.5V7c0-.8.2-1.2 1.3-1.2H17V3h-2.4C11.9 3 10.5 4.5 10.5 6.9v1.6H8v3h2.5V21H14v-9.5h2.6l.4-3H14z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
      <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.2 21H2l7.3-8.3L1.8 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.3 4.7H5.5l11.2 14.5z" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 3a9 9 0 00-7.7 13.6L3 21l4.5-1.2A9 9 0 1012 3zm0 1.8a7.2 7.2 0 11-3.7 13.4l-.3-.2-2.6.7.7-2.5-.2-.3A7.2 7.2 0 0112 4.8zM9 8.2c-.2 0-.4.1-.6.3-.2.3-.8.8-.8 2s.9 2.3 1 2.5c.1.2 1.8 2.8 4.4 3.8 2.2.8 2.6.7 3.1.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3l-1.6-.8c-.2-.1-.4-.1-.6.1l-.7.9c-.1.2-.3.2-.5.1-.3-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5l.4-.5.2-.4v-.4l-.7-1.7c-.2-.4-.4-.4-.6-.4H9z"
      />
    </svg>
  ),
};

export default function Footer() {
  const year = new Date().getFullYear();
  const s = siteConfig.socials;

  const socials = [
    s.facebook && { key: "facebook", label: "Facebook", href: s.facebook },
    s.whatsapp && { key: "whatsapp", label: "WhatsApp", href: `https://wa.me/${s.whatsapp}` },
    s.instagram && { key: "instagram", label: "Instagram", href: s.instagram },
    s.x && { key: "x", label: "X (Twitter)", href: s.x },
  ].filter(Boolean) as { key: keyof typeof icons; label: string; href: string }[];

  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto max-w-6xl px-6 pb-8 pt-14">
        <Logo />

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-zinc-400">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {col.more && (
                <Link
                  href={col.more.href}
                  className="mt-5 inline-block text-sm font-semibold text-white transition hover:translate-x-0.5"
                >
                  {col.more.label} ›
                </Link>
              )}
            </div>
          ))}

          {/* Contact column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-zinc-400">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="break-all transition hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              {s.whatsapp && (
                <li>
                  <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                    Chat on WhatsApp
                  </a>
                </li>
              )}
            </ul>
            <Link href="/contact" className="lm-btn lm-solid mt-6">
              Get a Free Quote
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center gap-5 border-t border-white/10 pt-6 text-sm text-zinc-500 md:flex-row md:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex gap-5 font-medium text-zinc-400">
            <Link href="/terms" className="transition hover:text-white">Terms</Link>
            <Link href="/privacy-policy" className="transition hover:text-white">Privacy</Link>
          </div>

          {socials.length > 0 ? (
            <div className="flex gap-2">
              {socials.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] text-zinc-300 transition hover:border-white/40 hover:bg-white/10 hover:text-white"
                >
                  {icons[item.key]}
                </a>
              ))}
              {s.trustpilot && (
                <a
                  href={s.trustpilot}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center px-2 text-sm font-medium text-zinc-300 transition hover:text-white"
                >
                  Trustpilot
                </a>
              )}
            </div>
          ) : (
            <span className="hidden w-10 md:block" />
          )}
        </div>
      </div>
    </footer>
  );
}
