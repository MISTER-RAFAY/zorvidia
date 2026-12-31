"use client";

import { useEffect, useRef } from "react";

export default function HeroVideo({
  src,
  poster,
}: {
  src: string;
  poster?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    video.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.autoplay = false;
      video.pause();
      return;
    }
    const tryPlay = () => {
      video.play().catch(() => {});
    };
    tryPlay();

    window.addEventListener("touchend", tryPlay, { once: true });
    window.addEventListener("click", tryPlay, { once: true });
    return () => {
      window.removeEventListener("touchend", tryPlay);
      window.removeEventListener("click", tryPlay);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden="true"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
