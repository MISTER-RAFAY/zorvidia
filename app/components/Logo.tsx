import Link from "next/link";

export function LogoMark({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/logo.png" alt="" className={className} />;
}

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Zorvidia"
      className="inline-flex items-center gap-[9px] justify-self-start text-[15.5px] font-semibold tracking-[-0.03em] text-white sm:text-[17px]"
    >
      <LogoMark />
      <span>
        Zor<span className="font-normal">vidia</span>
      </span>
    </Link>
  );
}