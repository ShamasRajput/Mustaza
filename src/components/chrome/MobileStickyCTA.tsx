"use client";

import { useEffect, useState } from "react";
import { useContactModal } from "@/components/contact/ContactModalProvider";
import { PhoneIcon } from "@/components/icons";
import { telHref } from "@/lib/whatsapp";

/**
 * Mobile-only bottom bar: Call + Request a callback. Appears once the
 * visitor scrolls past the first screen and hides while the modal is open.
 * WhatsApp stays on the floating widget, which lifts above this bar.
 */
export function MobileStickyCTA() {
  const { open, isOpen } = useContactModal();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shown = visible && !isOpen;

  useEffect(() => {
    const root = document.documentElement;
    if (shown) root.dataset.stickyBar = "true";
    else delete root.dataset.stickyBar;
    return () => {
      delete root.dataset.stickyBar;
    };
  }, [shown]);

  return (
    <div
      aria-hidden={!shown}
      inert={!shown}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 md:hidden ${
        shown ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="grid grid-cols-[auto_1fr] gap-3 pr-[4.5rem]">
        <a href={telHref} className="btn btn-outline px-4" aria-label="Call Mustaza">
          <PhoneIcon className="h-5 w-5" /> Call
        </a>
        <button
          type="button"
          className="btn btn-primary w-full"
          onClick={() => open({ intent: "callback", source: "mobile-sticky-bar" })}
        >
          Request a callback
        </button>
      </div>
    </div>
  );
}
