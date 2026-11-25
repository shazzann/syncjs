"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/* Smooth, slightly inertial scrolling for mouse wheel and trackpad, plus smooth in-page
   anchor jumps (e.g. /#services). Touch keeps the device's native scrolling.
   Off for visitors who prefer reduced motion. */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ duration: 1.1, smoothWheel: true, anchors: true });
    lenis.current = l;
    let raf = requestAnimationFrame(function loop(t) {
      l.raf(t);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  // New page: reset Lenis to the top (or the hash target) once the new page has rendered,
  // otherwise it keeps gliding toward the previous page's scroll position.
  useEffect(() => {
    const l = lenis.current;
    if (!l) return;
    l.stop();
    const hash = window.location.hash;
    // Exact position: section top minus the 72px header (Lenis would otherwise add CSS scroll margins on top).
    const toHash = () => {
      const el = hash ? document.querySelector(hash) : null;
      l.scrollTo(el ? el.getBoundingClientRect().top + window.scrollY - 72 : 0, { immediate: true, force: true });
    };
    const id = requestAnimationFrame(() => {
      l.resize();
      toHash();
      l.start();
    });
    // Hash links from another page: re-aim once images and fonts have settled the layout.
    const settle = hash ? setTimeout(toHash, 400) : undefined;
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(settle);
    };
  }, [pathname]);

  return null;
}
