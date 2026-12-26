import { createHash } from "node:crypto";
import { Resend } from "resend";
import { siteConfig } from "@/config/site";

export const runtime = "nodejs";

const resend = new Resend(process.env.RESEND_API_KEY);
const MAX_BODY_BYTES = 16_384;
const MAX_STORED_KEYS = 10_000;
const IP_WINDOW_MS = 15 * 60 * 1000;
const EMAIL_WINDOW_MS = 60 * 60 * 1000;
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

const allowedServices = new Set([
  "Guest Posting",
  "Niche Edits",
  "Link Building Packages",
  "Digital PR",
  "Local SEO & Citations",
  "Not sure yet",
  "Other",
]);
const allowedFounderSlugs = new Set([
  "",
  ...siteConfig.founders.map((founder) => founder.slug),
]);
const stringFields = [
  "name",
  "email",
  "website",
  "service",
  "message",
  "founder",
  "company",
] as const;
const allowedFields = new Set<string>([...stringFields, "startedAt"]);
const emailPattern =
  /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)+$/i;
const controlCharacters = /[\u0000-\u001f\u007f]/;
const linkPattern = /https?:\/\/|www\./gi;

type ContactSpamState = {
  ipAttempts: Map<string, number[]>;
  emailAttempts: Map<string, number[]>;
  fingerprints: Map<string, number>;
};

type GlobalWithContactSpamState = typeof globalThis & {
  __zorvidiaContactSpamState?: ContactSpamState;
};

// This in-memory limiter resets on restart and is per instance; it is a first layer for the current single Hostinger Node app.
const globalForContact = globalThis as GlobalWithContactSpamState;
const spamState = (globalForContact.__zorvidiaContactSpamState ??= {
  ipAttempts: new Map(),
  emailAttempts: new Map(),
  fingerprints: new Map(),
});

type ContactPayload = {
  name: string;
  email: string;
  website: string;
  service: string;
  message: string;
  founder: string;
  company: string;
  startedAt: number;
};

type JsonReadResult =
  | { kind: "ok"; value: unknown }
  | { kind: "too-large" }
  | { kind: "invalid" };

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

function pruneAttempts(entries: Map<string, number[]>, cutoff: number) {
  for (const [key, timestamps] of entries) {
    const activeTimestamps = timestamps.filter(
      (timestamp) => timestamp > cutoff,
    );
    if (activeTimestamps.length === 0) {
      entries.delete(key);
    } else if (activeTimestamps.length !== timestamps.length) {
      entries.set(key, activeTimestamps);
    }
  }
}

function pruneExpiredEntries(now: number) {
  pruneAttempts(spamState.ipAttempts, now - IP_WINDOW_MS);
  pruneAttempts(spamState.emailAttempts, now - EMAIL_WINDOW_MS);
  for (const [fingerprint, expiresAt] of spamState.fingerprints) {
    if (expiresAt <= now) spamState.fingerprints.delete(fingerprint);
  }
}

function setBounded<K, V>(map: Map<K, V>, key: K, value: V) {
  if (map.has(key)) {
    map.delete(key);
  } else if (map.size >= MAX_STORED_KEYS) {
    const oldestKey = map.keys().next();
    if (!oldestKey.done) map.delete(oldestKey.value);
  }
  map.set(key, value);
}

function recordRateLimitedAttempt(
  ip: string,
  email: string,
  now: number,
): boolean {
  const ipTimestamps = spamState.ipAttempts.get(ip) ?? [];
  const emailTimestamps = spamState.emailAttempts.get(email) ?? [];
  if (ipTimestamps.length >= 5 || emailTimestamps.length >= 3) return false;

  setBounded(spamState.ipAttempts, ip, [...ipTimestamps, now]);
  setBounded(spamState.emailAttempts, email, [...emailTimestamps, now]);
  return true;
}

function isAllowedOrigin(request: Request): boolean {
  const isProduction = process.env.NODE_ENV === "production";
  const value =
    request.headers.get("origin") || request.headers.get("referer");
  if (!value) return !isProduction;

  try {
    const origin = new URL(value);
    if (origin.username || origin.password) return false;

    const hostname = origin.hostname.toLowerCase();
    const productionHost =
      hostname === "zorvidia.net" || hostname === "www.zorvidia.net";
    const localHost = hostname === "localhost" || hostname === "127.0.0.1";

    if (isProduction) {
      return productionHost && origin.protocol === "https:" && !origin.port;
    }

    return (
      (productionHost && ["http:", "https:"].includes(origin.protocol)) ||
      (localHost && ["http:", "https:"].includes(origin.protocol))
    );
  } catch {
    return false;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isContactPayload(value: Record<string, unknown>): value is ContactPayload {
  if (Object.keys(value).some((key) => !allowedFields.has(key))) return false;
  return (
    stringFields.every((field) => typeof value[field] === "string") &&
    typeof value.startedAt === "number"
  );
}

async function readJsonBody(request: Request): Promise<JsonReadResult> {
  const reader = request.body?.getReader();
  if (!reader) return { kind: "invalid" };

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      totalBytes += value.byteLength;
      if (totalBytes > MAX_BODY_BYTES) {
        try {
          await reader.cancel();
        } catch {
          console.error("Could not cancel oversized contact request body.");
        }
        return { kind: "too-large" };
      }
      chunks.push(value);
    }
  } catch {
    return { kind: "invalid" };
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return {
      kind: "ok",
      value: JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)),
    };
  } catch {
    return { kind: "invalid" };
  }
}

function isValidWebsite(website: string): boolean {
  if (!website) return true;
  if (/\s|[\u0000-\u001f\u007f]/u.test(website)) return false;

  const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(website);
  if (hasScheme && !/^https?:\/\//i.test(website)) return false;

  try {
    const url = new URL(
      /^https?:\/\//i.test(website) ? website : `https://${website}`,
    );
    return (
      ["http:", "https:"].includes(url.protocol) &&
      !url.username &&
      !url.password &&
      url.hostname.includes(".")
    );
  } catch {
    return false;
  }
}

function getClientIp(request: Request): string {
  const forwardedIp = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    .trim();
  const realIp = request.headers.get("x-real-ip")?.trim();
  return (forwardedIp || realIp || "unknown").slice(0, 128);
}

export async function POST(request: Request) {
  pruneExpiredEntries(Date.now());

  const contentType = request.headers
    .get("content-type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();
  if (contentType !== "application/json") {
    return jsonError("Invalid request.", 415);
  }

  const contentLength = request.headers.get("content-length");
  if (contentLength !== null && Number(contentLength) > MAX_BODY_BYTES) {
    return jsonError("Message is too large.", 413);
  }

  const parsedBody = await readJsonBody(request);
  if (parsedBody.kind === "too-large") {
    return jsonError("Message is too large.", 413);
  }
  if (parsedBody.kind === "invalid" || !isRecord(parsedBody.value)) {
    return jsonError("Invalid request.", 400);
  }

  if (!isAllowedOrigin(request)) {
    return jsonError("Invalid request.", 403);
  }

  const company = parsedBody.value.company;
  if (typeof company === "string" && company.trim()) {
    return Response.json({ ok: true });
  }

  const startedAt = parsedBody.value.startedAt;
  if (typeof startedAt !== "number" || !Number.isFinite(startedAt)) {
    return Response.json({ ok: true });
  }

  const now = Date.now();
  const elapsed = now - startedAt;
  if (elapsed > 2 * 60 * 60 * 1000 || startedAt > now + 60_000) {
    return jsonError("Please refresh the page and try again.", 400);
  }
  if (elapsed < 2500) {
    return Response.json({ ok: true });
  }

  if (!isContactPayload(parsedBody.value)) {
    return jsonError("Please check the form and try again.", 400);
  }

  const name = parsedBody.value.name.replace(/[\r\n]/g, "").trim();
  const email = parsedBody.value.email.replace(/[\r\n]/g, "").trim();
  const website = parsedBody.value.website.replace(/[\r\n]/g, "").trim();
  const service = parsedBody.value.service.replace(/[\r\n]/g, "").trim();
  const message = parsedBody.value.message.trim().replace(/\r\n?/g, "\n");
  const rawFounder = parsedBody.value.founder.trim();
  const founder = rawFounder === "rafya" ? "rafay" : rawFounder;

  if (
    name.length < 2 ||
    name.length > 80 ||
    controlCharacters.test(name) ||
    email.length > 254 ||
    !emailPattern.test(email) ||
    website.length > 200 ||
    !isValidWebsite(website) ||
    !allowedServices.has(service) ||
    message.length < 10 ||
    message.length > 3000 ||
    !allowedFounderSlugs.has(founder)
  ) {
    return jsonError("Please check the form and try again.", 400);
  }

  if ((message.match(linkPattern) ?? []).length > 5) {
    return jsonError("Please remove extra links and try again.", 400);
  }

  const currentTime = Date.now();
  pruneExpiredEntries(currentTime);
  const normalizedEmail = email.toLowerCase();
  const clientIp = getClientIp(request);
  if (!recordRateLimitedAttempt(clientIp, normalizedEmail, currentTime)) {
    return jsonError("Too many messages. Please try again later.", 429);
  }

  const fingerprint = createHash("sha256")
    .update(`${normalizedEmail}\n${message}`)
    .digest("hex");
  if (spamState.fingerprints.has(fingerprint)) {
    return Response.json({ ok: true });
  }
  setBounded(
    spamState.fingerprints,
    fingerprint,
    currentTime + DUPLICATE_WINDOW_MS,
  );

  const target = siteConfig.founders.find(
    (candidate) => candidate.slug === founder,
  );
  const to = target?.email ?? process.env.CONTACT_TO_EMAIL;
  if (!to) {
    spamState.fingerprints.delete(fingerprint);
    console.error("Contact email destination is not configured.");
    return jsonError("Failed to send message.", 502);
  }

  try {
    const { error } = await resend.emails.send({
      from: "Zorvidia Website <contact@zorvidia.net>",
      to,
      replyTo: email,
      subject: `New ${service} enquiry from ${name}${target ? ` (for ${target.name})` : ""}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Website: ${website || "-"}`,
        `Service: ${service}`,
        `For founder: ${target?.name || "-"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    if (error) {
      spamState.fingerprints.delete(fingerprint);
      console.error("Contact email delivery failed.");
      return jsonError("Failed to send message.", 502);
    }

    return Response.json({ ok: true });
  } catch {
    spamState.fingerprints.delete(fingerprint);
    console.error("Contact email delivery failed.");
    return jsonError("Failed to send message.", 502);
  }
}