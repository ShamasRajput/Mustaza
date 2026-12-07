"use client";

import { useId, useRef, useState } from "react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";

const TABS = [
  {
    key: "fbr",
    label: "FBR",
    region: "Pakistan · goods",
    heading: "Federal Board of Revenue",
    who: "Manufacturers, importers, distributors, wholesalers and retailers registered for sales tax.",
    needs: ["Every invoice reported in real time", "IRN returned per invoice", "Scannable QR printed on the invoice", "Offline queue that syncs on reconnect"],
    route: "Easy Invoicing or ERPNext with FBR built in, or your existing software connected via the FBR invoice API.",
    service: "FBR digital invoicing",
  },
  {
    key: "srb",
    label: "SRB",
    region: "Sindh · services",
    heading: "Sindh Revenue Board",
    who: "Restaurants, banquet halls, hotels, IT firms and other notified service providers in Sindh.",
    needs: ["Service invoices reported to SRB", "SRB verification code on each receipt", "Correct Sindh tariff codes"],
    route: "SRB POS and e-invoicing integration, with dual FBR + SRB reporting if you sell goods and services.",
    service: "SRB integration",
  },
  {
    key: "fta",
    label: "UAE FTA",
    region: "UAE · VAT-registered",
    heading: "UAE Federal Tax Authority",
    who: "VAT-registered UAE businesses, mainland and free zone (DMCC, JAFZA, DAFZA, DIFC), per the FTA/MoF rollout.",
    needs: ["Peppol PINT UAE invoices (UBL 2.1 XML)", "Exchange through an Accredited Service Provider", "5% VAT handled correctly", "Arabic and English invoice output"],
    route: "ERPNext UAE e-invoicing, Easy Invoicing for retail, or middleware for your current system.",
    service: "UAE e-invoicing",
  },
] as const;

/** Accessible tabs (WAI-ARIA pattern): arrow keys move between authorities. */
export function JurisdictionSwitcher() {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent) {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const next =
      e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : (active + dir + TABS.length) % TABS.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  const tab = TABS[active];

  return (
    <div>
      <div role="tablist" aria-label="Tax authority" className="flex border-b border-line" onKeyDown={onKeyDown}>
        {TABS.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            id={`${base}-tab-${t.key}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`relative -mb-px flex-1 px-3 pb-4 pt-2 text-left transition-colors sm:flex-none sm:px-0 sm:pr-12 ${
              i === active ? "text-ink" : "text-muted hover:text-ink"
            }`}
          >
            <span className="block font-display text-2xl font-semibold sm:text-4xl">{t.label}</span>
            <span className="mt-1 block font-mono text-[11px] uppercase tracking-wide">{t.region}</span>
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 h-[2px] transition-colors sm:right-12 ${i === active ? "bg-highlight" : "bg-transparent"}`}
            />
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${base}-panel`}
        aria-labelledby={`${base}-tab-${tab.key}`}
        className="grid gap-10 pt-10 lg:grid-cols-[1fr_1.1fr]"
      >
        <div>
          <h3 className="text-3xl sm:text-4xl">{tab.heading}</h3>
          <p className="mt-4 text-lg text-muted">{tab.who}</p>
          <p className="mt-6 text-ink">
            <span className="font-mono text-xs uppercase tracking-wide text-highlight">Our route · </span>
            {tab.route}
          </p>
          <ContactTrigger
            service={tab.service}
            intent="review"
            source={`jurisdiction:${tab.key}`}
            className="btn btn-primary mt-8"
          >
            Check my {tab.label} setup <span className="arrow" aria-hidden="true">→</span>
          </ContactTrigger>
        </div>
        <ul className="divide-y divide-line rounded-brand-lg border border-line bg-surface/60">
          {tab.needs.map((n, i) => (
            <li key={n} className="flex items-baseline gap-5 px-6 py-5">
              <span className="font-mono text-xs text-highlight">0{i + 1}</span>
              <span className="text-lg">{n}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
