"use client";

import { useEffect, useState } from "react";
import { SampleQr } from "./SampleQr";

const STAGES = [
  { label: "Invoice created", tone: "muted" },
  { label: "Validating with FBR…", tone: "accent" },
  { label: "Reported to FBR · IRN issued", tone: "ok" },
] as const;

const LINES = [
  { item: "Inventory distribution / Batch A4", qty: 1, amount: 86000 },
  { item: "Packaging & logistics service", qty: 1, amount: 40000 },
];
const SUBTOTAL = 126000;
const TAX = 22680;

const pkr = (n: number) => n.toLocaleString("en-PK");

/**
 * Light-theme hero visual: a thermal receipt that cycles through the real
 * FBR flow (created → validating → IRN + QR). Clearly marked as a sample.
 */
export function ReceiptDemo() {
  // Start on the final, fully informative frame (what no-JS and
  // reduced-motion visitors see); animate the cycle only when allowed.
  const [stage, setStage] = useState(2);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStage((s) => (s + 1) % STAGES.length), 2400);
    return () => window.clearInterval(id);
  }, []);

  const current = STAGES[stage];
  const reported = stage === 2;

  return (
    <figure className="relative mx-auto w-full max-w-[380px]" aria-label="Sample invoice being reported to FBR">
      {/* printer slot */}
      <div className="relative z-10 mx-[-14px] h-4 rounded-full bg-ink shadow-[0_8px_20px_-6px_rgba(7,16,46,0.5)]" />
      <div
        className="relative -mt-2 bg-white px-6 pb-9 pt-7 font-mono text-[12.5px] leading-relaxed text-[#1b2240] shadow-[0_30px_60px_-30px_rgba(7,16,46,0.35)] motion-safe:animate-[print-in_1.1s_ease-out_both]"
      >
        {/* torn/perforated bottom edge */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-[7px] h-2"
          style={{
            background: "radial-gradient(circle at 7px 8px, transparent 5px, #fff 5.5px) repeat-x",
            backgroundSize: "14px 8px",
          }}
        />
        <div className="flex items-start justify-between">
          <div>
            <p className="font-sans text-[15px] font-bold tracking-tight text-[#0a1230]">Your Business (Pvt) Ltd</p>
            <p className="text-[11px] text-[#5a6384]">NTN 0000000-0 · STRN 00-00-0000-000-00</p>
          </div>
          <span className="rounded-[3px] border border-dashed border-[#a3a9bd] px-1.5 py-0.5 text-[10px] tracking-wide text-[#5a6384]">
            SAMPLE
          </span>
        </div>

        <div className="my-4 border-t border-dashed border-[#c4c8d6]" />
        <div className="flex justify-between text-[11px] text-[#5a6384]">
          <span>INV-0142</span>
          <span>Counter 2 · 23 Nov 2026</span>
        </div>
        <div className="my-3 border-t border-dashed border-[#c4c8d6]" />

        <ul className="space-y-1.5">
          {LINES.map((l) => (
            <li key={l.item} className="flex justify-between gap-4">
              <span className="truncate">
                {l.qty} × {l.item}
              </span>
              <span className="tabular-nums">{pkr(l.amount)}</span>
            </li>
          ))}
        </ul>
        <div className="my-3 border-t border-dashed border-[#c4c8d6]" />
        <dl className="space-y-1">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd className="tabular-nums">{pkr(SUBTOTAL)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Sales tax 18%</dt>
            <dd className="tabular-nums">{pkr(TAX)}</dd>
          </div>
          <div className="flex justify-between pt-1 font-sans text-[15px] font-bold text-[#0a1230]">
            <dt>Total (Rs.)</dt>
            <dd className="tabular-nums">{pkr(SUBTOTAL + TAX)}</dd>
          </div>
        </dl>

        <div className="mt-5 grid grid-cols-[84px_1fr] items-center gap-4 border-t border-dashed border-[#c4c8d6] pt-5">
          <div className="relative h-[84px] w-[84px]">
            <div
              className={`absolute inset-0 transition-[clip-path,opacity] duration-700 ${
                reported ? "opacity-100 [clip-path:inset(0_0_0_0)]" : "opacity-30 [clip-path:inset(0_0_100%_0)]"
              }`}
            >
              <SampleQr className="h-full w-full text-[#0a1230]" />
            </div>
            {!reported && (
              <div className="absolute inset-0 grid place-items-center rounded-[3px] border border-dashed border-[#c4c8d6] text-[10px] text-[#8a90a6]">
                QR
              </div>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-wide text-[#8a90a6]">FBR IRN</p>
            <p className={`truncate tabular-nums transition-colors ${reported ? "text-[#0a1230]" : "text-[#c0c4d2]"}`}>
              {reported ? "SAMPLE·0142·7F3A·91C" : "— — — — — —"}
            </p>
            <p
              aria-live="polite"
              className={`mt-2 inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold ${
                current.tone === "ok" ? "text-[#047857]" : current.tone === "accent" ? "text-[#1f55f5]" : "text-[#5a6384]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full bg-current ${current.tone === "accent" ? "motion-safe:animate-[blink_0.8s_steps(2)_infinite]" : ""}`}
              />
              {current.label}
            </p>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center font-mono text-[11px] text-muted">
        Illustration · sample invoice, not a real IRN
      </figcaption>
    </figure>
  );
}
