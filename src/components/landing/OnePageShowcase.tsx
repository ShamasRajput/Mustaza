"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ScreenFrame } from "@/components/visuals/ScreenFrame";
import fullPage from "@/assets/screens/one-page-full.webp";

/** Pixel offsets (in the stitched screenshot) where each step's view starts. */
const STEPS = [
  {
    title: "Start the invoice",
    desc: "Invoice details and buyer, at the top of the page.",
    y: 0,
  },
  {
    title: "Items and tax, totalled live",
    desc: "HS code, rate and quantity. Sales tax adds itself up.",
    y: 1380,
  },
  {
    title: "New customer? Add them here",
    desc: "The buyer form sits on the same page and fills the invoice above.",
    y: 2720,
  },
  {
    title: "New item? Add it here too",
    desc: "HS code, unit and tax rate. It drops straight into the invoice table.",
    y: 3660,
  },
] as const;

const STEP_MS = 4200;
/** Visible window is 16:10 of the image width. */
const VIEW_H = (fullPage.width * 10) / 16;
const MAX_Y = fullPage.height - VIEW_H;

/**
 * Easy Invoicing's one-page flow: a real full-page screenshot (test data)
 * that scrolls itself from the invoice down to quick customer and item
 * creation. Pauses on hover/focus; no autoplay with reduced motion.
 */
export function OnePageShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    if (rootRef.current) io.observe(rootRef.current);
    return () => {
      mq.removeEventListener("change", sync);
      io.disconnect();
    };
  }, []);

  const playing = !paused && !reduced && inView;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % STEPS.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [playing, active]);

  const y = Math.min(STEPS[active].y, MAX_Y);
  const shift = `-${((y / fullPage.height) * 100).toFixed(3)}%`;
  const thumbTop = `${((y / fullPage.height) * 100).toFixed(2)}%`;
  const thumbH = `${((VIEW_H / fullPage.height) * 100).toFixed(2)}%`;

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14"
    >
      <ol className="space-y-3">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`relative w-full overflow-hidden rounded-[14px] border p-5 text-left transition-colors ${
                i === active ? "border-highlight/50 bg-surface" : "border-transparent hover:border-line hover:bg-surface/50"
              }`}
            >
              <span className="flex items-baseline gap-4">
                <span className={`font-mono text-xs ${i === active ? "text-highlight" : "text-muted"}`}>0{i + 1}</span>
                <span className="font-display text-xl font-semibold text-ink">{s.title}</span>
              </span>
              <span className="mt-1.5 block pl-9 text-muted">{s.desc}</span>
              {i === active && playing && (
                <span
                  key={`bar-${active}`}
                  aria-hidden="true"
                  className="onepage-progress absolute bottom-0 left-0 h-[2px] bg-highlight"
                  style={{ animationDuration: `${STEP_MS}ms` }}
                />
              )}
            </button>
          </li>
        ))}
      </ol>

      <ScreenFrame label="Easy Invoicing · New FBR DI Invoice">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={fullPage}
            alt="Full Easy Invoicing invoice page: invoice and buyer details, items and totals, then quick customer and quick item forms on the same page"
            sizes="(min-width: 1024px) 680px, 100vw"
            quality={90}
            placeholder="blur"
            className="h-auto w-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
            style={{ transform: `translateY(${shift})` }}
          />
          {/* page-position indicator */}
          <span aria-hidden="true" className="absolute bottom-2 right-1.5 top-2 w-1 rounded-full bg-black/5">
            <span
              className="absolute left-0 w-1 rounded-full bg-black/25 transition-[top] duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
              style={{ top: thumbTop, height: thumbH }}
            />
          </span>
        </div>
      </ScreenFrame>
    </div>
  );
}
