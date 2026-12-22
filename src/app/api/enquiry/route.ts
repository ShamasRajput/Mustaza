import {
  cleanEnquiry,
  messageOrDefault,
  validateEnquiry,
  type EnquiryInput,
  type EnquiryResponse,
} from "@/lib/enquiry";
import { site } from "@/content/site";

/**
 * POST /api/enquiry
 *
 * Delivery (see README / .env.example). Every configured channel is used:
 *  - Email             – RESEND_API_KEY; sent to ENQUIRY_EMAIL_TO (default mustaza796@gmail.com)
 *  - CRM, one of:
 *      ERPNext directly – ERP_URL + ERP_API_KEY + ERP_API_SECRET
 *      Existing proxy   – ENQUIRY_FORWARD_URL (e.g. https://api.mustaza.com/enquiry)
 * The visitor sees success if at least one channel delivered; failures are logged.
 * With nothing configured, ENQUIRY_TEST_MODE=true logs the lead and does NOT deliver
 * it; otherwise the route answers 503, so the form never claims a submission was
 * delivered when it was not.
 */

/** Where enquiries are emailed unless ENQUIRY_EMAIL_TO overrides it. Kept here, not in content/site, so it never reaches the browser. */
const ENQUIRY_EMAIL_TO_DEFAULT = "mustaza796@gmail.com";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 2500;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

function json(body: EnquiryResponse, status = 200) {
  return Response.json(body, { status });
}

const FALLBACK = `Please try again, or message us on WhatsApp at ${site.phoneDisplay}.`;

export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot and fill-time checks: answer like a success so bots learn nothing.
  const honeypot = typeof raw.website === "string" ? raw.website.trim() : "";
  const startedAt = Number(raw.startedAt);
  const tooFast = Number.isFinite(startedAt) && Date.now() - startedAt < MIN_FILL_MS;
  if (honeypot || tooFast) {
    console.info("[enquiry] spam check triggered; discarded");
    return json({ ok: true });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return json(
      {
        ok: false,
        error: `You've sent several enquiries in a short time. Please wait a few minutes, or message us on WhatsApp at ${site.phoneDisplay}.`,
      },
      429,
    );
  }

  const input = cleanEnquiry(raw);
  const fieldErrors = validateEnquiry(input);
  if (Object.keys(fieldErrors).length > 0) {
    return json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, 422);
  }

  const source = typeof raw.source === "string" ? raw.source.slice(0, 80) : "website";

  const channels: { name: string; send: () => Promise<void> }[] = [];
  if (process.env.RESEND_API_KEY) {
    channels.push({ name: "email", send: () => deliverByEmail(input, source) });
  }
  if (process.env.ERP_URL && process.env.ERP_API_KEY && process.env.ERP_API_SECRET) {
    channels.push({ name: "erpnext", send: () => deliverToErpNext(input, source) });
  } else if (process.env.ENQUIRY_FORWARD_URL) {
    channels.push({ name: "proxy", send: () => deliverToProxy(input, ip) });
  }

  if (channels.length === 0) {
    if (process.env.ENQUIRY_TEST_MODE === "true") {
      console.info("[enquiry] TEST MODE – not delivered:", { ...input, source });
      return json({ ok: true, testMode: true });
    }
    console.error("[enquiry] No delivery target configured. Set RESEND_API_KEY, ENQUIRY_FORWARD_URL or ERP_* variables.");
    return json({ ok: false, error: `Our enquiry form is temporarily unavailable. ${FALLBACK}` }, 503);
  }

  const results = await Promise.allSettled(channels.map((c) => c.send()));
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[enquiry] ${channels[i].name} delivery failed:`, r.reason);
  });
  if (results.some((r) => r.status === "fulfilled")) return json({ ok: true });
  return json({ ok: false, error: `We couldn't send your enquiry just now. ${FALLBACK}` }, 502);
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

/** Email the enquiry through Resend's HTTP API (no SDK needed). */
async function deliverByEmail(input: EnquiryInput, source: string) {
  const service = input.service || "General enquiry";
  const rows: [string, string][] = [
    ["Name", input.name],
    ["Phone", input.phone],
    ["Email", input.email || "(not given)"],
    ["Service", service],
    ["Message", messageOrDefault(input)],
    ["Sent from", source],
    ["Received", new Date().toLocaleString("en-GB", { timeZone: "Asia/Karachi" }) + " (Karachi time)"],
  ];
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.ENQUIRY_EMAIL_FROM || "Mustaza website <onboarding@resend.dev>",
      to: (process.env.ENQUIRY_EMAIL_TO || ENQUIRY_EMAIL_TO_DEFAULT).split(",").map((s) => s.trim()),
      ...(input.email ? { reply_to: input.email } : {}),
      subject: `New website enquiry: ${service} from ${input.name}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
        .map(
          ([k, v]) =>
            `<tr><td style="color:#555;vertical-align:top"><b>${k}</b></td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
        )
        .join("")}</table>`,
    }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  }
}

/** Forward to the existing Mustaza proxy, using its documented payload. */
async function deliverToProxy(input: EnquiryInput, ip: string) {
  const res = await fetch(process.env.ENQUIRY_FORWARD_URL as string, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-Forwarded-For": ip,
    },
    body: JSON.stringify({
      name: input.name,
      phone: input.phone,
      email: input.email,
      company: "",
      preferred_office: "",
      service_of_interest: input.service || "General enquiry",
      message: messageOrDefault(input),
      website: "",
    }),
    signal: AbortSignal.timeout(15_000),
  });
  const data = (await res.json().catch(() => null)) as { success?: boolean; error?: string } | null;
  if (!res.ok || !data?.success) {
    throw new Error(`Proxy responded ${res.status}: ${data?.error ?? "no body"}`);
  }
}

/** Create a Lead in ERPNext directly (same shape the proxy uses). */
async function deliverToErpNext(input: EnquiryInput, source: string) {
  const base = (process.env.ERP_URL as string).replace(/\/+$/, "");
  const message = messageOrDefault(input);
  const payload: Record<string, unknown> = {
    first_name: input.name,
    lead_name: input.name,
    mobile_no: input.phone,
    company_name: input.name,
    custom_service_of_interest: input.service || "General enquiry",
    custom_message: message,
    request_type: "Product Enquiry",
    source: "Website",
    notes: [
      {
        note: [
          "Website Enquiry (Next.js site):",
          `Service of Interest: ${input.service || "General enquiry"}`,
          `Opened from: ${source}`,
          `Message: ${message}`,
        ].join("\n"),
      },
    ],
  };
  if (input.email) payload.email_id = input.email;

  const res = await fetch(`${base}/api/resource/Lead`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `token ${process.env.ERP_API_KEY}:${process.env.ERP_API_SECRET}`,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    throw new Error(`ERPNext responded ${res.status}: ${await res.text()}`);
  }
}
