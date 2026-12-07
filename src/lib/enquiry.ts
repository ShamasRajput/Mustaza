/**
 * Enquiry validation shared by the browser form and the API route.
 * Rules mirror the existing Mustaza enquiry proxy (proxy/server.js) so
 * anything the form accepts is also accepted downstream.
 */

export type EnquiryInput = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export const LIMITS = {
  name: 120,
  phone: 30,
  email: 150,
  service: 120,
  message: 2000,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalisePhone(phone: string) {
  return phone.replace(/[\s\-().]/g, "");
}

export function isValidPhone(phone: string) {
  return /^\+?[0-9]{7,16}$/.test(normalisePhone(phone));
}

export function stripTags(input: unknown, max: number) {
  if (typeof input !== "string") return "";
  return input.replace(/<[^>]*>?/gm, "").trim().slice(0, max);
}

export function cleanEnquiry(raw: Record<string, unknown>): EnquiryInput {
  return {
    name: stripTags(raw.name, LIMITS.name),
    phone: stripTags(raw.phone, LIMITS.phone),
    email: stripTags(raw.email, LIMITS.email).toLowerCase(),
    service: stripTags(raw.service, LIMITS.service),
    message: stripTags(raw.message, LIMITS.message),
  };
}

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (input.name.length < 2) {
    errors.name = "Please tell us your name.";
  }
  if (!input.phone) {
    errors.phone = "We need a number to call or WhatsApp you back.";
  } else if (!isValidPhone(input.phone)) {
    errors.phone = "That number doesn't look right. Try 0325-6068305 or +44 20 1234 5678.";
  }
  if (input.email && !EMAIL_RE.test(input.email)) {
    errors.email = "Please check the email address, or leave it blank.";
  }
  return errors;
}

/** The proxy requires a message; fill a useful default when left blank. */
export function messageOrDefault(input: EnquiryInput) {
  if (input.message) return input.message;
  const topic = input.service && input.service !== "Not sure yet" ? ` about ${input.service}` : "";
  return `Callback requested via the website${topic}.`;
}

export type EnquiryResponse =
  | { ok: true; testMode?: boolean }
  | { ok: false; error: string; fieldErrors?: EnquiryErrors };
