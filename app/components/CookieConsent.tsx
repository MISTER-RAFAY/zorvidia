"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";

export const CONSENT_KEY = "zorvidia-cookie-consent";
export const CONSENT_EVENT = "zorvidia-cookie-consent-change";

type Choice = "accepted" | "rejected" | null;
type ConsentSnapshot = Choice | "loading";

const choiceButtonClass =
  "flex-1 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-semibold text-white transition hover:bg-white/10";

function subscribeToConsent(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getConsentSnapshot(): ConsentSnapshot {
  if (typeof window === "undefined") return "loading";
  const saved = window.localStorage.getItem(CONSENT_KEY);
  return saved === "accepted" || saved === "rejected" ? saved : null;
}

function getServerConsentSnapshot(): ConsentSnapshot {
  return "loading";
}

export default function CookieConsent() {
  const choice = useSyncExternalStore(
    subscribeToConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );
  const [open, setOpen] = useState(false);

  function decide(next: Exclude<Choice, null>) {
    const wasAccepted = choice === "accepted";
    window.localStorage.setItem(CONSENT_KEY, next);
    setOpen(false);
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: next }));
    // If analytics already loaded this session, reload so rejecting
    // actually stops it instead of only applying on the next visit.
    if (next === "rejected" && wasAccepted) window.location.reload();
  }

  if (choice === "loading") return null;

  if (choice && !open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-4 z-50 rounded-full border border-white/20 bg-zinc-900/90 px-4 py-2 text-xs font-medium text-zinc-300 backdrop-blur transition hover:bg-zinc-800 hover:text-white"
      >
        Cookies
      </button>
    );
  }

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-white/15 bg-zinc-900/95 p-5 shadow-2xl backdrop-blur"
    >
      <p className="text-sm leading-relaxed text-zinc-300">
        We use Google Analytics cookies to understand how visitors use this
        site. They only load if you accept. See our{" "}
        <Link
          href="/privacy-policy"
          className="font-medium text-white underline underline-offset-2"
        >
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => decide("accepted")}
          className={choiceButtonClass}
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => decide("rejected")}
          className={choiceButtonClass}
        >
          Reject
        </button>
      </div>
    </div>
  );
}
