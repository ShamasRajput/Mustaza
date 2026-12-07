"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { enquiryServiceOptions, site } from "@/content/site";
import {
  cleanEnquiry,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryInput,
  type EnquiryResponse,
} from "@/lib/enquiry";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";

type Status = "idle" | "submitting" | "success" | "error";

type Props = {
  service?: string;
  source?: string;
  submitLabel?: string;
  /** Element to render the heading of the success state (modal uses h2) */
  successHeadingLevel?: "h2" | "h3";
  /** Focus the name field on mount (used by the modal) */
  autoFocusFirst?: boolean;
  onDone?: () => void;
};

const EMPTY: EnquiryInput = { name: "", phone: "", email: "", service: "", message: "" };

/**
 * The one contact form used everywhere (modal, contact page, dark landing).
 * Client + server validation share src/lib/enquiry.ts.
 */
export function ContactForm({
  service,
  source = "website",
  submitLabel = "Send enquiry",
  successHeadingLevel = "h2",
  autoFocusFirst = false,
  onDone,
}: Props) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const [values, setValues] = useState<EnquiryInput>({ ...EMPTY, service: service ?? "" });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [testMode, setTestMode] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const shouldReset = useRef(false);

  useEffect(() => {
    startedAt.current = Date.now();
    if (autoFocusFirst) {
      formRef.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
    }
  }, [autoFocusFirst]);

  // Note: the modal remounts this form (key) on every open, so the
  // pre-selected `service` is always applied through initial state.

  // Activity keeps hidden routes mounted: clear a stale success state when hidden.
  useLayoutEffect(() => {
    return () => {
      if (shouldReset.current) {
        shouldReset.current = false;
        setStatus("idle");
        setValues({ ...EMPTY });
      }
    };
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function update<K extends keyof EnquiryInput>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function focusFirstError(errs: EnquiryErrors) {
    const first = (["name", "phone", "email"] as const).find((k) => errs[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(first))}`)?.focus();
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const cleaned = cleanEnquiry(values as unknown as Record<string, unknown>);
    const errs = validateEnquiry(cleaned);
    setErrors(errs);
    if (Object.keys(errs).length) {
      focusFirstError(errs);
      return;
    }

    setStatus("submitting");
    setServerError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...cleaned,
          source,
          website: honeypot.current?.value ?? "",
          startedAt: startedAt.current,
        }),
      });
      const data = (await res.json().catch(() => null)) as EnquiryResponse | null;
      if (data?.ok) {
        setSubmittedName(cleaned.name.split(" ")[0] ?? "");
        setTestMode(Boolean(data.testMode));
        setStatus("success");
        shouldReset.current = true;
        return;
      }
      if (data && !data.ok && data.fieldErrors) {
        setErrors(data.fieldErrors);
        focusFirstError(data.fieldErrors);
      }
      setServerError(data && !data.ok ? data.error : `Something went wrong. Please try again or WhatsApp us on ${site.phoneDisplay}.`);
      setStatus("error");
    } catch {
      setServerError(`You appear to be offline. Please try again, or WhatsApp us on ${site.phoneDisplay}.`);
      setStatus("error");
    }
  }

  function reset() {
    setValues({ ...EMPTY, service: service ?? "" });
    setErrors({});
    setStatus("idle");
    shouldReset.current = false;
    startedAt.current = Date.now();
  }

  const fallbackWhatsApp = whatsappUrl(
    [
      "Hi Mustaza, I tried your website form.",
      values.name && `Name: ${values.name}`,
      values.service && `Interested in: ${values.service}`,
      values.message && `Details: ${values.message}`,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  if (status === "success") {
    const Heading = successHeadingLevel;
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="outline-none">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-ok-soft text-ok">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12.5l4.2 4.2L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <Heading className="text-2xl sm:text-3xl">
          Thank you{submittedName ? `, ${submittedName}` : ""}. We&apos;ve got it.
        </Heading>
        <p className="mt-3 text-muted">
          An engineer from our Karachi team will review your details and contact you {site.responseTime}. If
          it&apos;s urgent, WhatsApp us and mention your name.
        </p>
        {testMode && (
          <p className="mt-4 rounded-brand border border-dashed border-line px-3 py-2 font-mono text-xs text-muted">
            Test mode: this enquiry was logged on the server but not delivered. See README to connect the CRM.
          </p>
        )}
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
            <WhatsAppIcon className="h-5 w-5" /> Continue on WhatsApp
          </a>
          {onDone ? (
            <button type="button" className="btn btn-outline" onClick={onDone}>
              Back to the page
            </button>
          ) : (
            <button type="button" className="btn btn-outline" onClick={reset}>
              Send another enquiry
            </button>
          )}
        </div>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={submitting} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id={id("name")}
          label="Full name"
          required
          error={errors.name}
          input={
            <input
              id={id("name")}
              name="name"
              autoComplete="name"
              className="field"
              value={values.name}
              onChange={(e) => update("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? id("name-err") : undefined}
              maxLength={120}
              required
            />
          }
        />
        <Field
          id={id("phone")}
          label="Phone / WhatsApp"
          required
          hint="Pakistan or international"
          error={errors.phone}
          input={
            <input
              id={id("phone")}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="0325-6068305"
              className="field"
              value={values.phone}
              onChange={(e) => update("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={[id("phone-hint"), errors.phone ? id("phone-err") : ""].filter(Boolean).join(" ")}
              maxLength={30}
              required
            />
          }
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id={id("email")}
          label="Email"
          optional
          error={errors.email}
          input={
            <input
              id={id("email")}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              className="field"
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? id("email-err") : undefined}
              maxLength={150}
            />
          }
        />
        <Field
          id={id("service")}
          label="What do you need help with?"
          input={
            <select
              id={id("service")}
              name="service"
              className="field appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' stroke='%23889' stroke-width='1.6' fill='none'/%3E%3C/svg%3E\")",
              }}
              value={values.service}
              onChange={(e) => update("service", e.target.value)}
            >
              <option value="">Choose one (optional)</option>
              {enquiryServiceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          }
        />
      </div>

      <Field
        id={id("message")}
        label="Anything we should know?"
        optional
        input={
          <textarea
            id={id("message")}
            name="message"
            rows={3}
            placeholder="e.g. 2 branches, currently billing in Excel, need FBR by month end"
            className="field min-h-[6rem] resize-y"
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            maxLength={2000}
          />
        }
      />

      {/* Honeypot: hidden from people and assistive tech, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input ref={honeypot} id={id("website")} name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {status === "error" && serverError && (
        <div role="alert" className="rounded-brand border border-danger/40 bg-danger-soft px-4 py-3 text-sm">
          <p className="font-semibold text-danger">Your enquiry wasn&apos;t sent.</p>
          <p className="mt-1 text-ink">{serverError}</p>
          <a
            href={fallbackWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 font-semibold text-link underline underline-offset-4"
          >
            Send these details on WhatsApp instead
          </a>
        </div>
      )}

      <div className="mt-1 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          We only use your details to reply to this enquiry.
        </p>
        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={submitting}>
          {submitting ? (
            <>
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
              />
              Sending…
            </>
          ) : status === "error" ? (
            "Try again"
          ) : (
            <>
              {submitLabel} <span className="arrow" aria-hidden="true">→</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  input,
  error,
  hint,
  required,
  optional,
}: {
  id: string;
  label: string;
  input: React.ReactNode;
  error?: string;
  hint?: string;
  required?: boolean;
  optional?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {required && (
          <span className="text-danger" aria-hidden="true">
            {" "}*
          </span>
        )}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {input}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      )}
      {hint && error && <span id={`${id}-hint`} hidden />}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
