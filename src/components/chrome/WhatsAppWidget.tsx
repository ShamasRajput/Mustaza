import { WhatsAppIcon } from "@/components/icons";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Persistent WhatsApp button, rendered by both root layouts so it is on
 * every route. When the mobile sticky bar is visible it lifts above it
 * (html[data-sticky-bar] is set by MobileStickyCTA).
 */
export function WhatsAppWidget() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Mustaza on WhatsApp, ${site.phoneDisplay}`}
      className="wa-widget group fixed bottom-5 right-5 z-40 flex items-center sm:bottom-7 sm:right-7"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none mr-3 hidden translate-x-2 rounded-brand bg-ink px-3 py-2 text-sm font-semibold text-bg opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block"
      >
        Chat with us
      </span>
      <span className="wa-pulse relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
    </a>
  );
}
