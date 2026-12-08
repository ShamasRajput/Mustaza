"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Start every new page at the top.
 *
 * Next.js scrolls to the first *rendered* element of the new page. With
 * partial prefetching the hero can still be empty at that moment, so it
 * picks section 2. This resets to the top after a forward navigation,
 * and leaves back/forward (browser restores position) and #anchor links alone.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const first = useRef(true);
  const popped = useRef(false);

  useEffect(() => {
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (popped.current) {
      popped.current = false;
      return;
    }
    if (window.location.hash) return;

    const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    toTop();
    // again after paint and once streamed content has settled
    const raf = requestAnimationFrame(toTop);
    const t = window.setTimeout(toTop, 120);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [pathname]);

  return null;
}
