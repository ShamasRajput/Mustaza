"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { intentCopy, useContactModal } from "./ContactModalProvider";
import { ContactForm } from "./ContactForm";
import { CloseIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { site } from "@/content/site";
import { telHref, whatsappUrl } from "@/lib/whatsapp";

/**
 * The single, global contact modal. Built on <dialog>.showModal(), which
 * gives a focus trap, Escape-to-close and an inert background for free.
 * Background scroll is locked via html[data-modal-open].
 */
export function ContactModal() {
  const { isOpen, context, close } = useContactModal();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descId = useId();
  // Remount the form on every open so the bot timer and stale errors reset.
  const [formKey, setFormKey] = useState(0);

  const intent = context.service && !context.intent ? "service" : (context.intent ?? "general");
  const copy = intentCopy[intent];
  const title =
    intent === "service" && context.service ? `Let's talk about ${context.service}` : copy.title;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      restoreFocus.current = document.activeElement as HTMLElement | null;
      setFormKey((k) => k + 1);
      dialog.showModal();
      document.documentElement.dataset.modalOpen = "true";
      // The freshly mounted form focuses its first field (autoFocusFirst).
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Close if this tree is hidden (e.g. navigation between root layouts).
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      dialog?.close();
      delete document.documentElement.dataset.modalOpen;
    };
  }, []);

  function handleClose() {
    delete document.documentElement.dataset.modalOpen;
    close();
    restoreFocus.current?.focus?.();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descId}
      onClose={handleClose}
      onClick={(e) => {
        // Click on the backdrop (the dialog element itself, outside the panel)
        if (e.target === e.currentTarget) dialogRef.current?.close();
      }}
      className="contact-dialog m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 text-ink backdrop:bg-transparent sm:m-auto sm:h-auto sm:max-h-[calc(100dvh-3rem)] sm:max-w-[44rem]"
    >
      <div className="flex h-full flex-col overflow-y-auto overscroll-contain bg-surface shadow-[var(--shadow-pop)] sm:h-auto sm:rounded-brand-lg sm:border sm:border-line">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface/95 px-5 py-3 backdrop-blur sm:hidden">
          <span className="eyebrow">Talk to Mustaza</span>
          <CloseButton onClick={() => dialogRef.current?.close()} />
        </div>

        <div className="relative px-5 pb-6 pt-6 sm:px-9 sm:pb-9 sm:pt-9">
          <div className="absolute right-5 top-5 hidden sm:block">
            <CloseButton onClick={() => dialogRef.current?.close()} />
          </div>

          <p className="eyebrow hidden sm:block">Reply {site.responseTime}</p>
          <h2 id={titleId} className="mt-0 pr-10 text-[1.75rem] leading-tight sm:mt-3 sm:text-[2.1rem]">
            {title}
          </h2>
          <p id={descId} className="mt-3 max-w-[34rem] text-muted">
            {copy.lead}
          </p>

          <div className="mt-7">
            <ContactForm
              key={formKey}
              service={context.service}
              source={context.source}
              submitLabel={copy.submit}
              autoFocusFirst={formKey > 0}
              onDone={() => dialogRef.current?.close()}
            />
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-sm sm:flex-row sm:items-center sm:gap-6">
            <span className="text-muted">Prefer to talk now?</span>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-ink hover:text-link"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25d366]" /> WhatsApp {site.phoneDisplay}
            </a>
            <a href={telHref} className="inline-flex items-center gap-2 font-semibold text-ink hover:text-link">
              <PhoneIcon className="h-4 w-4" /> Call us
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close contact form"
      className="inline-flex h-10 w-10 items-center justify-center rounded-brand border border-line text-ink transition-colors hover:border-line-strong hover:bg-bg"
    >
      <CloseIcon className="h-5 w-5" />
    </button>
  );
}
