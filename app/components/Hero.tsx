import Link from "next/link";

const VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260818_072341_50851634-bbc3-4c33-9acc-7647d4db44aa.mp4";

const d = (delay: string, duration?: string) =>
  ({ "--d": delay, ...(duration ? { animationDuration: duration } : {}) }) as React.CSSProperties;

export default function Hero() {
  return (
    <section id="top" className="relative -mt-[72px] flex min-h-[100svh] flex-col overflow-hidden bg-black">
      {/* Background video, 100% opacity, koi overlay nahi */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={VIDEO}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-1 flex-col pt-[72px]">
        {/* Bottom-centered copy */}
        <div className="flex flex-1 items-end justify-center px-5 pb-9 pt-2 sm:px-6 lg:pb-16 min-[1280px]:pb-[85px]">
          <div className="flex w-full max-w-[760px] flex-col items-center text-center min-[1280px]:max-w-[860px] min-[1600px]:max-w-[980px]">
            <span
              className="appear appear--pop mb-4 inline-flex items-center gap-2 rounded-[5px] bg-gradient-to-r from-[#7d7d7d] via-[#2a2a2a] to-[#0a0a0a] px-[15px] py-[9px] text-[12.5px] tracking-[-0.01em] text-[#f2f2f2] sm:mb-[22px]"
              style={d("0.22s")}
            >
              <svg viewBox="0 0 24 24" width="18" height="20" fill="#fff" className="badge-star" style={{ filter: "drop-shadow(0 0 3px rgba(255,255,255,0.45))" }} aria-hidden="true">
                <path d="M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z" />
              </svg>
              Off-Page SEO Agency
            </span>

            <h1 className="hero-h1 flex flex-col items-center text-[34px] font-medium leading-[1.12] tracking-[-0.045em] text-white min-[901px]:text-[42px] min-[1280px]:text-[54px] min-[1600px]:text-[64px] min-[1920px]:text-[76px]">
              <span className="headline-line appear appear--mask" style={d("0.42s")}>
                Build <em>Authority</em>
              </span>
              <span className="headline-line appear appear--mask" style={d("0.62s")}>
                Win Google.
              </span>
            </h1>

            <p
              className="appear appear--soft mt-[18px] max-w-[470px] text-[16px] leading-[1.55] tracking-[-0.015em] text-[#9a9a9a] min-[1600px]:max-w-[540px] min-[1600px]:text-[18px]"
              style={d("0.82s", "1.25s")}
            >
              Zorvidia is an off-page SEO agency. We build safe, relevant links
              through guest posting, niche edits, link building, digital PR and local SEO.
            </p>

            <div className="mt-[26px] flex w-full flex-col items-center justify-center gap-[10px] sm:w-auto sm:flex-row">
              <Link href="/contact" className="lm-btn lm-hero lm-solid appear appear--btn w-full sm:w-auto" style={d("0.96s")}>
                Get a Free Quote
              </Link>
              <Link href="/services" className="lm-btn lm-hero lm-ghost appear appear--side w-full sm:w-auto" style={d("1.1s")}>
                View Services
              </Link>
            </div>
          </div>
        </div>

        {/* Stats: sirf sachi baatein */}
        <footer className="flex flex-col items-center gap-4 px-5 pb-7 text-[15px] tracking-[-0.015em] text-[#d8d8d8] lg:flex-row lg:justify-between lg:px-[72px] lg:pb-9 lg:text-[13.5px]">
          <div className="appear appear--stat inline-flex items-center gap-[14px] lg:whitespace-nowrap" style={d("1.12s")}>
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
              <defs>
                <linearGradient id="zl" x1="3" y1="2" x2="14" y2="22" gradientUnits="userSpaceOnUse">
                  <stop offset=".38" stopColor="#fff" />
                  <stop offset=".62" stopColor="#3a3a3a" />
                </linearGradient>
                <linearGradient id="zr" x1="13" y1="2" x2="24" y2="22" gradientUnits="userSpaceOnUse">
                  <stop offset=".38" stopColor="#3a3a3a" />
                  <stop offset=".62" stopColor="#fff" />
                </linearGradient>
              </defs>
              <rect x="3.4" y="2.6" width="7.2" height="18.8" rx="3.6" fill="url(#zl)" />
              <rect x="13.4" y="2.6" width="7.2" height="18.8" rx="3.6" fill="url(#zr)" />
              <rect x="9.2" y="10.9" width="5.6" height="2.2" rx="1.1" fill="#4a4a4a" />
            </svg>
            5 off-page SEO services
          </div>

          <div className="appear appear--stat inline-flex items-center gap-[14px] lg:whitespace-nowrap" style={d("1.28s")}>
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
              <rect x="2.4" y="2.4" width="19.2" height="19.2" rx="6.2" fill="#fff" />
              <path d="M12 7.1v7.4M8.15 12.35L12 16.2l3.85-3.85" stroke="#111" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
            Every link listed in your report
          </div>

          <div className="appear appear--stat inline-flex items-center gap-[14px] lg:whitespace-nowrap" style={d("1.44s")}>
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
              <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" stroke="#e8e8e8" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M8.8 12.2l2.2 2.2 4.2-4.4" stroke="#e8e8e8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Hand-checked sites, no PBNs
          </div>
        </footer>
      </div>
    </section>
  );
}
