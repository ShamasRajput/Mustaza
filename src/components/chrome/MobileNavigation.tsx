"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { mainNav, site } from "@/content/site";
import { telHref, whatsappUrl } from "@/lib/whatsapp";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const lastPath = useRef(pathname);

  // Close on route change (also covers browser back/forward).
  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      setOpen(false);
    }
  }, [pathname]);

  // Close if Activity hides this tree.
  useLayoutEffect(() => () => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.dataset.modalOpen = "true";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      delete root.dataset.modalOpen;
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-brand border border-line text-ink"
      >
        {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto border-t border-line bg-bg"
      >
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col py-6">
          <ul className="divide-y divide-line border-y border-line">
            {mainNav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onNavigate={() => setOpen(false)}
                  className="flex items-baseline justify-between py-4 font-display text-2xl font-bold"
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                  <span className="font-mono text-xs font-normal text-muted">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-3">
            <ContactTrigger intent="review" source="mobile-menu" onOpened={() => setOpen(false)} className="btn btn-primary w-full">
              Book a free FBR review
            </ContactTrigger>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp {site.phoneDisplay}
            </a>
            <a href={telHref} className="btn btn-outline w-full">
              <PhoneIcon className="h-5 w-5" /> Call us
            </a>
          </div>

          <p className="mt-auto pt-10 text-sm text-muted">
            {site.email} · Karachi · London
          </p>
        </nav>
      </div>
    </div>
  );
}
