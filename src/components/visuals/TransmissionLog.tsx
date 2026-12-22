"use client";

import { useEffect, useState } from "react";
import { SampleQr } from "./SampleQr";

type Item = {
  inv: string;
  to: "FBR" | "SRB" | "UAE FTA";
  amount: string;
  result: string;
  resultLabel: string;
};

const FEED: Item[] = [
  { inv: "INV-0142", to: "FBR", amount: "Rs 148,680", result: "IRN issued", resultLabel: "FBR IRN" },
  { inv: "SRV-0088", to: "SRB", amount: "Rs 23,400", result: "Verification code issued", resultLabel: "SRB code" },
  { inv: "AE-2209", to: "UAE FTA", amount: "AED 12,600", result: "Accepted via ASP", resultLabel: "Peppol UUID" },
  { inv: "INV-0143", to: "FBR", amount: "Rs 9,440", result: "IRN issued", resultLabel: "FBR IRN" },
];

const REF: Record<Item["to"], string> = {
  FBR: "SAMPLE·0142·7F3A",
  SRB: "SAMPLE·SRB·88C1",
  "UAE FTA": "SAMPLE·AE·2209",
};

const TONE: Record<Item["to"], string> = {
  FBR: "text-[#b3c5ff] border-[#8fa9ff]/35",
  SRB: "text-[#7dd3fc] border-[#38bdf8]/35",
  "UAE FTA": "text-[#6ee7b7] border-[#34d399]/35",
};

/**
 * Dark-hero centrepiece: one sample invoice inside the console panel, moving
 * from "transmitting" to "reported", with earlier invoices fading below.
 * Simulated and labelled as such.
 */
export function TransmissionLog() {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: number;
    const cycle = () => {
      setIndex((i) => (i + 1) % FEED.length);
      setDone(false);
      t = window.setTimeout(() => setDone(true), 1300);
    };
    const id = window.setInterval(cycle, 3600);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(t);
    };
  }, []);

  const item = FEED[index];
  const history = [1, 2, 3].map((k) => FEED[(index - k + FEED.length * 2) % FEED.length]);

  return (
    // Sizes follow the panel (cqw), not the window, so nothing collides at any size.
    <div className="absolute inset-0 [container-type:size]">
    <div className="relative flex h-full flex-col justify-center px-[clamp(0.75rem,6cqw,1.75rem)] py-[clamp(0.5rem,4cqh,1.5rem)]">
      <p className="relative font-mono text-[10px] uppercase tracking-[0.06em] text-[#9db6ff]/80">
        Simulated · sample data
      </p>

      {/* current invoice */}
      <div
        key={item.inv}
        className="relative mt-[clamp(0.5rem,3.5cqh,1rem)] w-full rounded-2xl border border-white/10 bg-[#0d1a44]/90 p-[clamp(0.75rem,5cqw,1.25rem)] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm motion-safe:animate-[log-in_450ms_ease-out_both]"
        aria-live="polite"
      >
        <div className="flex items-center justify-between gap-3 whitespace-nowrap font-mono text-[11px]">
          <span className="text-[#a6b3d6]">{item.inv}</span>
          <span className={`rounded-full border px-2 py-0.5 ${TONE[item.to]}`}>→ {item.to}</span>
        </div>
        <div className="mt-[clamp(0.5rem,3.5cqh,1rem)] flex items-center justify-between gap-[clamp(0.75rem,4cqw,1rem)]">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-wide text-[#a6b3d6]/70">Invoice total</p>
            <p className="mt-1 whitespace-nowrap font-display text-[clamp(1rem,7.4cqw,1.7rem)] font-semibold tabular-nums leading-none tracking-tight text-white">
              {item.amount}
            </p>
          </div>
          <div className="relative aspect-square w-[clamp(2.75rem,17cqw,4rem)] flex-none rounded-md bg-white p-1.5">
            <div className={`h-full w-full transition-opacity duration-500 ${done ? "opacity-100" : "opacity-0"}`}>
              <SampleQr className="h-full w-full text-[#0a1230]" seed={index * 13 + 7} />
            </div>
            {!done && (
              <span className="absolute inset-0 grid place-items-center">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#0a1230]/20 border-t-[#0a1230]/70" />
              </span>
            )}
          </div>
        </div>
        <div className="mt-[clamp(0.5rem,3.5cqh,1rem)] h-px w-full overflow-hidden bg-white/10">
          <div
            className={`h-full bg-[#4f7bff] transition-[width] ease-out ${done ? "w-full duration-[1200ms]" : "w-0 duration-0"}`}
          />
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 text-[12px]">
          <span className={`inline-flex flex-none items-center gap-1.5 whitespace-nowrap font-semibold ${done ? "text-[#6ee7b7]" : "text-[#9db6ff]"}`}>
            <span className={`h-1.5 w-1.5 rounded-full bg-current ${done ? "" : "motion-safe:animate-[blink_0.8s_steps(2)_infinite]"}`} />
            {done ? item.result : `Transmitting to ${item.to}…`}
          </span>
          <span className="min-w-0 truncate font-mono text-[10.5px] text-[#a6b3d6]/70">
            {done ? REF[item.to] : "— — —"}
          </span>
        </div>
      </div>

      {/* earlier invoices, fading into the dark */}
      <ul className="relative mt-[clamp(0.5rem,4cqh,1.25rem)] w-full space-y-2 px-1 font-mono text-[11px]" aria-hidden="true">
        {history.map((h, i) => (
          <li key={`${h.inv}-${i}`} className="flex justify-between gap-3 whitespace-nowrap last:[@container(max-height:290px)]:hidden" style={{ opacity: 0.55 - i * 0.17 }}>
            <span className="text-[#a6b3d6]">{h.inv} → {h.to}</span>
            <span className="min-w-0 truncate text-[#6ee7b7]">✓ {h.result}</span>
          </li>
        ))}
      </ul>
    </div>
    </div>
  );
}
