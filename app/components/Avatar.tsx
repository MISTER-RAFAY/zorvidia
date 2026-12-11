import Image from "next/image";

export default function Avatar({
  size = 64,
  src,
  alt = "",
}: {
  size?: number;
  src?: string;
  alt?: string;
}) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 p-[2px]"
      style={{ width: size, height: size }}
    >
      <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-zinc-900">
        {src ? (
          <Image
            src={src}
            alt={alt}
            width={size}
            height={size}
            className="h-full w-full object-cover"
          />
        ) : (
          <svg viewBox="0 0 24 24" className="h-[70%] w-[70%]" fill="none">
            <circle cx="12" cy="9" r="4" fill="#a78bfa" />
            <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" fill="#22d3ee" />
          </svg>
        )}
      </span>
    </span>
  );
}