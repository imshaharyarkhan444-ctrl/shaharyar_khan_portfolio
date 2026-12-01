"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Phones: the address bar showing/hiding must not re-measure every scene.
ScrollTrigger.config({ ignoreMobileResize: true });

/** How far one key press scrolls, in screen heights. */
const ARROW_STEP = 0.35;
const PAGE_STEP = 0.9;

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Re-measure once everything that can change the page height is ready.
    const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
    window.addEventListener("load", refresh);
    window.addEventListener("preloader:done", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});

    const cleanupRefresh = () => {
      window.removeEventListener("load", refresh);
      window.removeEventListener("preloader:done", refresh);
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return cleanupRefresh;

    const lenis = new Lenis({
      lerp: 0.085, // lower = smoother and softer
      wheelMultiplier: 1.6, // one mouse-wheel notch travels further
      smoothWheel: true, // phones keep their native touch scrolling
      anchors: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Keyboard: a proper, smooth step instead of the browser's tiny 40px jump.
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      // Menu or lightbox open: they lock the page scroll.
      if (document.documentElement.style.overflow === "hidden") return;

      const el = e.target as HTMLElement | null;
      if (el?.closest("input, textarea, select, [contenteditable='true']")) return;

      const vh = window.innerHeight;
      const slow = e.repeat ? 0.35 : 1; // holding a key shouldn't fly
      let delta = 0;

      switch (e.key) {
        case "ArrowDown":
          delta = vh * ARROW_STEP * slow;
          break;
        case "ArrowUp":
          delta = -vh * ARROW_STEP * slow;
          break;
        case "PageDown":
          delta = vh * PAGE_STEP;
          break;
        case "PageUp":
          delta = -vh * PAGE_STEP;
          break;
        case " ":
          if (el?.closest("button, a, summary")) return;
          delta = (e.shiftKey ? -1 : 1) * vh * PAGE_STEP;
          break;
        case "Home":
          e.preventDefault();
          lenis.scrollTo(0, { duration: 1.6 });
          return;
        case "End":
          e.preventDefault();
          lenis.scrollTo(lenis.limit, { duration: 1.6 });
          return;
        default:
          return;
      }

      e.preventDefault();
      const next = Math.min(Math.max(lenis.targetScroll + delta, 0), lenis.limit);
      lenis.scrollTo(next, { duration: 0.9 });
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cleanupRefresh();
      window.removeEventListener("keydown", onKey);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}