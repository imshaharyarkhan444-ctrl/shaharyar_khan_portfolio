"use client";

import ScrubSection, { type FocusStop, type Frames, type Stop } from "@/components/ScrubSection";

/** The last second of the video is a soft glow that fills the frame: hold it for the title. */
const STOPS: readonly Stop[] = [
  [0, 0],
  [0.08, 2],
  [0.3, 5],
  [0.62, 8.2],
  [0.78, 9.9],
  [1, 9.9],
];

/** Phone frame sequence (see /public/seq/bridge). */
const FRAMES: Frames = { dir: "/seq/bridge", count: 30, duration: 10 };
const FOCUS_X: readonly FocusStop[] = [
  [0, 58],
  [1, 58],
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

function onProgress(p: number, root: HTMLElement) {
  // Soft blend from the dark Skills section into the white scene
  const top = root.querySelector<HTMLElement>("[data-top]");
  if (top) top.style.opacity = String(1 - clamp(p / 0.05));

  const end = root.querySelector<HTMLElement>("[data-end]");
  if (end) {
    const t = clamp((p - 0.8) / 0.1);
    end.style.opacity = String(t);
    end.style.transform = `translateY(${(1 - t) * 24}px)`;
  }
}

/** Scroll-driven bridge between the story/skills and the real projects. */
export default function Bridge() {
  return (
    <>
      <ScrubSection
        id="bridge"
        src="/videos/bridge.mp4"
        poster="/images/bridge_poster.jpg"
        distance={4}
        mobileDistance={3}
        stops={STOPS}
        frames={FRAMES}
        focusX={FOCUS_X}
        focusY={60}
        onProgress={onProgress}
      >
        <div
          data-top
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-plum to-transparent"
        />
        <div className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center pb-[12vh]">
          <p
            data-end
            className="font-display text-[clamp(2rem,4vw,4.2rem)] font-bold text-night"
            style={{ opacity: 0 }}
          >
            Now, the real work.
          </p>
        </div>
      </ScrubSection>
      <div
        aria-hidden="true"
        className="h-[30vh] bg-gradient-to-b from-[#e4d9e5] to-night md:h-[45vh]"
      />
    </>
  );
}