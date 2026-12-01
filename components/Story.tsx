"use client";

import ScrubSection, { type FocusStop, type Frames } from "@/components/ScrubSection";

const captions = [
  "A great cafe. Almost no customers.",
  "I build the website.",
  "Orders and messages start coming in.",
  "Now the tables are full.",
];

/** Scroll progress where each caption starts and ends. Matches the video's four shots. */
const CUTS = [0, 0.2, 0.5, 0.8, 1];
const FADE = 0.04;

/** Phone frame sequence (see /public/seq/story) and the crop that follows each shot. */
const FRAMES: Frames = { dir: "/seq/story", count: 40, duration: 10 };
const FOCUS_X: readonly FocusStop[] = [
  [0, 76],
  [0.2, 76],
  [0.27, 36],
  [0.5, 36],
  [0.57, 72],
  [0.8, 74],
  [0.87, 45],
  [1, 45],
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

function onProgress(p: number, root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-cap]").forEach((el, i) => {
    const last = i === captions.length - 1;
    const fadeIn = i === 0 ? 1 : clamp((p - CUTS[i]) / FADE);
    const fadeOut = last ? 1 : clamp((CUTS[i + 1] - p) / FADE);
    const o = Math.min(fadeIn, fadeOut);
    el.style.opacity = String(o);
    el.style.transform = `translateY(${(1 - o) * 24}px)`;
  });
  const bar = root.querySelector<HTMLElement>("[data-bar]");
  if (bar) bar.style.transform = `scaleX(${p})`;
}

export default function Story() {
  return (
    <ScrubSection
      id="story"
      src="/videos/story.mp4"
      poster="/images/story_poster.jpg"
      distance={4}
      mobileDistance={3.5}
      frames={FRAMES}
      focusX={FOCUS_X}
      focusY={40}
      onProgress={onProgress}
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-night/90 via-night/50 to-transparent" />

      <div className="absolute inset-x-6 bottom-12 z-20 md:inset-x-auto md:bottom-16 md:left-[5vw] md:w-[min(48vw,44rem)]">
        <p className="mb-3 text-sm text-orchid">Why I build websites</p>

        {/* With scroll animation (desktop and phones): one line at a time */}
        <div className="relative hidden h-[7.5rem] group-data-[scrub=on]:block md:h-[9rem]">
          {captions.map((c, i) => (
            <p
              key={c}
              data-cap
              className="absolute inset-x-0 top-0 font-display text-[clamp(1.8rem,3.4vw,3.6rem)] font-bold leading-[1.08] text-white"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              {c}
            </p>
          ))}
        </div>

        {/* Reduced motion: the whole story as a short list */}
        <ul className="space-y-2 group-data-[scrub=on]:hidden">
          {captions.map((c) => (
            <li key={c} className="font-display text-xl font-bold text-white">
              {c}
            </li>
          ))}
        </ul>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 hidden h-1 bg-white/15 group-data-[scrub=on]:block">
        <div
          data-bar
          className="h-full origin-left bg-gradient-to-r from-slate via-orchid to-coral"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </ScrubSection>
  );
}