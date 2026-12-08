"use client";

import { useState } from "react";
import Image from "next/image";
import { ScreenFrame } from "@/components/visuals/ScreenFrame";
import invoiceShot from "@/assets/screens/invoice-submitted.webp";
import customerShot from "@/assets/screens/one-page-add-customer.webp";
import itemShot from "@/assets/screens/one-page-add-item.webp";

const STEPS = [
  {
    title: "Make the invoice",
    desc: "Buyer, items and 18% tax totalled live. Send to FBR from the same screen.",
    image: invoiceShot,
    alt: "Easy Invoicing FBR invoice screen with invoice summary and a Send to FBR button",
  },
  {
    title: "New customer? Add them here",
    desc: "Fill the buyer form below the invoice. Their details fill in above.",
    image: customerShot,
    alt: "Create New Customer (Buyer) form on the invoice page, with auto-fill into invoice fields",
  },
  {
    title: "New item? Add it here too",
    desc: "HS code, unit and tax rate. It drops straight into the invoice table.",
    image: itemShot,
    alt: "Create New Item / Product form on the invoice page, with add as line item in invoice table",
  },
] as const;

/** Easy Invoicing's one-page flow, shown with real screenshots (test data). */
export function OnePageShowcase() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
      <ol className="space-y-3">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`w-full rounded-[14px] border p-5 text-left transition-colors ${
                i === active
                  ? "border-highlight/50 bg-surface"
                  : "border-transparent hover:border-line hover:bg-surface/50"
              }`}
            >
              <span className="flex items-baseline gap-4">
                <span className={`font-mono text-xs ${i === active ? "text-highlight" : "text-muted"}`}>0{i + 1}</span>
                <span className="font-display text-xl font-semibold text-ink">{s.title}</span>
              </span>
              <span className="mt-1.5 block pl-9 text-muted">{s.desc}</span>
            </button>
          </li>
        ))}
      </ol>

      <ScreenFrame label="Easy Invoicing · FBR DI Invoice">
        <div className="flex aspect-[16/10] items-center">
          <Image
            key={step.image.src}
            src={step.image}
            alt={step.alt}
            sizes="(min-width: 1024px) 680px, 100vw"
            className="panel-in h-auto max-h-full w-full object-contain"
            placeholder="blur"
          />
        </div>
      </ScreenFrame>
    </div>
  );
}
