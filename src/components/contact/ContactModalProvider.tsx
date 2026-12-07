"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

/**
 * Global contact-modal state. Lives in the root layouts so every route
 * shares one modal and one form; CTAs anywhere call `open()` with context
 * that shapes the heading and pre-selects the service.
 */

export type ContactIntent = "general" | "callback" | "review" | "demo" | "trial" | "service";

export type ContactContext = {
  intent?: ContactIntent;
  /** Pre-selected value for the service field */
  service?: string;
  /** Analytics/CRM breadcrumb, e.g. "hero", "services:erp" */
  source?: string;
};

type Ctx = {
  isOpen: boolean;
  context: ContactContext;
  open: (context?: ContactContext) => void;
  close: () => void;
};

const ContactModalContext = createContext<Ctx | null>(null);

export function ContactModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [context, setContext] = useState<ContactContext>({});

  const open = useCallback((next: ContactContext = {}) => {
    setContext(next);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ isOpen, context, open, close }), [isOpen, context, open, close]);
  return <ContactModalContext.Provider value={value}>{children}</ContactModalContext.Provider>;
}

export function useContactModal() {
  const ctx = useContext(ContactModalContext);
  if (!ctx) throw new Error("useContactModal must be used inside <ContactModalProvider>");
  return ctx;
}

export const intentCopy: Record<ContactIntent, { title: string; lead: string; submit: string }> = {
  general: {
    title: "Tell us what you're looking for",
    lead: "Share a few details and an engineer will get back to you within one working day.",
    submit: "Send enquiry",
  },
  callback: {
    title: "Request a callback",
    lead: "Leave your number and we'll call or WhatsApp you within one working day.",
    submit: "Request a callback",
  },
  review: {
    title: "Get a free compliance review",
    lead: "We'll check your registration, counters and invoice format, and tell you the fastest route to FBR, SRB or UAE FTA compliance.",
    submit: "Book my free review",
  },
  demo: {
    title: "See it working on a live demo",
    lead: "We keep client names confidential, so instead we'll walk you through a live demo and sandbox workflow.",
    submit: "Request a demo",
  },
  trial: {
    title: "Start your 30-day free trial",
    lead: "Tell us how you bill today and we'll set up Easy Invoicing or ERPNext, FBR connection included.",
    submit: "Start my free trial",
  },
  service: {
    title: "Let's discuss your requirements",
    lead: "Tell us a little about your business and we'll come back with a clear plan and written price.",
    submit: "Talk to our team",
  },
};
