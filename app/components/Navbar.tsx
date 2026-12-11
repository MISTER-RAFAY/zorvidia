"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";

type Item = { href: string; label: string; icon: string };

const icons: Record<string, string> = {
  users: "M16 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM21 20v-1a4 4 0 00-3-3.9M16 4.1a3.5 3.5 0 010 6.8",
  news: "M5 4h11a2 2 0 012 2v14H7a2 2 0 01-2-2V4zM18 8h2v10a2 2 0 01-2 2M9 8h5M9 12h5M9 16h3",
  mic: "M12 15a3 3 0 003-3V6a3 3 0 00-6 0v6a3 3 0 003 3zM19 11a7 7 0 01-14 0M12 18v3",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  chart: "M4 20V10M10 20V4M16 20v-8M22 20H2",
  report: "M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6",
};

const caseLinks: Item[] = [
  { href: "/case-studies", label: "All Case Studies", icon: "chart" },
  { href: "/case-studies#reporting", label: "How We Report", icon: "report" },
];

const companyLinks: Item[] = [
  { href: "/about", label: "About Us", icon: "users" },
  { href: "/newsroom", label: "Newsroom", icon: "news" },
  { href: "/speaking", label: "Speaking", icon: "mic" },
  { href: "/contact", label: "Contact Us", icon: "mail" },
];

function Icon({ name }: { name: string }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300 transition group-hover/item:bg-violet-500/20 group-hover/item:text-cyan-300">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={icons[name]} />
      </svg>
    </span>
  );
}

function DropItem({ item }: { item: Item }) {
  return (
    <Link
      href={item.href}
      className="group/item flex items-center gap-3 rounded-xl p-2 text-sm text-zinc-200 transition hover:bg-white/5 hover:text-white"
    >
      <Icon name={item.icon} />
      {item.label}
    </Link>
  );
}

const dropShow =
  "invisible absolute top-full pt-4 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100";

const panel =
  "rounded-2xl border border-white/10 bg-black/90 p-3 shadow-2xl shadow-black/60 backdrop-blur-xl";

function Chevron() {
  return <span className="ml-1.5 text-[10px] opacity-70 transition group-hover:rotate-180">▾</span>;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState<string | null>(null);

  const close = () => {
    setOpen(false);
    setGroup(null);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setGroup(null);
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => {
      if (mq.matches) {
        setOpen(false);
        setGroup(null);
      }
    };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-black/30 backdrop-blur-xl">
        <nav className="mx-auto grid h-[72px] max-w-[1600px] grid-cols-[1fr_auto] items-center gap-2 px-4 sm:px-10 lg:grid-cols-[1fr_auto_1fr]">
          <Logo />

          {/* Desktop pills */}
          <div className="hidden items-center gap-2 lg:flex">
            <Link href="/services" className="lm-pill">Services</Link>

            <div className="group relative">
              <button className="lm-pill">Case Studies<Chevron /></button>
              <div className={`${dropShow} left-1/2 w-64 -translate-x-1/2`}>
                <div className={panel}>
                  {caseLinks.map((i) => (
                    <DropItem key={i.href} item={i} />
                  ))}
                </div>
              </div>
            </div>

            <Link href="/blog" className="lm-pill">Blog</Link>
            <Link href="/faq" className="lm-pill">FAQ</Link>

            <div className="group relative">
              <button className="lm-pill">Company<Chevron /></button>
              <div className={`${dropShow} right-0 w-[32rem]`}>
                <div className={`${panel} grid grid-cols-[1fr_13rem] gap-3`}>
                  <div className="grid content-start gap-1">
                    {companyLinks.map((i) => (
                      <DropItem key={i.href} item={i} />
                    ))}
                  </div>
                  <Link
                    href="/founders"
                    className="group/f flex flex-col items-center rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center transition hover:border-white/30"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/logo.png"
                      alt="Zorvidia"
                      className="h-20 w-20 object-contain"
                    />

                    <span className="mt-3 text-base font-semibold tracking-tight text-white">
                      Zor<span className="font-normal">vidia</span>
                    </span>

                    <span className="mt-3 text-xs font-bold uppercase tracking-widest text-zinc-200 transition group-hover/f:translate-x-0.5">
                      Meet the Founders →
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3 justify-self-end">
            <Link href="/contact" className="lm-btn lm-solid">
              Get a Quote
            </Link>
            <button
              onClick={() => setOpen(!open)}
              aria-controls="mobile-nav"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-[42px] w-[42px] place-content-center gap-[5px] rounded-md border border-white/15 bg-black/50 transition hover:border-white/30 hover:bg-white/5 lg:hidden"
            >
              <span className={`block h-[1.5px] w-4 rounded-[1px] bg-white transition duration-300 ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
              <span className={`block h-[1.5px] w-4 rounded-[1px] bg-white transition duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`block h-[1.5px] w-4 rounded-[1px] bg-white transition duration-300 ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-40 overflow-y-auto bg-black/70 px-[22px] pb-8 pt-24 backdrop-blur-2xl lg:hidden"
        >
          <div className="mx-auto flex max-w-md flex-col gap-3">
            <Link href="/services" onClick={close} className="lm-pill lm-pill-lg">Services</Link>

            {[
              { id: "case", label: "Case Studies", items: caseLinks },
              { id: "company", label: "Company", items: companyLinks },
            ].map((g) => (
              <div key={g.id} className="flex flex-col gap-2">
                <button
                  onClick={() => setGroup(group === g.id ? null : g.id)}
                  className="lm-pill lm-pill-lg"
                >
                  {g.label}
                  <span className={`text-xs transition ${group === g.id ? "rotate-180" : ""}`}>▾</span>
                </button>
                {group === g.id && (
                  <div className="ml-3 flex flex-col border-l border-white/15 pl-3">
                    {g.items.map((i) => (
                      <Link key={i.href} href={i.href} onClick={close} className="rounded-lg p-3 text-zinc-300 hover:bg-white/5 hover:text-white">
                        {i.label}
                      </Link>
                    ))}
                    {g.id === "company" && (
                      <Link href="/founders" onClick={close} className="rounded-lg p-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-white/5">
                        Meet the Founders →
                      </Link>
                    )}
                  </div>
                )}
              </div>
            ))}
            <Link href="/blog" onClick={close} className="lm-pill lm-pill-lg">Blog</Link>
            <Link href="/faq" onClick={close} className="lm-pill lm-pill-lg">FAQ</Link>
          </div>
        </div>
      )}
    </>
  );
}