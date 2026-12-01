"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrubSection, { type FocusStop, type Frames, type Stop } from "@/components/ScrubSection";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** [scroll progress, video second]: calm while he types, long and dramatic through the fall. */
const STOPS: readonly Stop[] = [
  [0, 0],
  [0.08, 4.5],
  [0.18, 7],
  [0.45, 11.2],
  [0.55, 12.3],
  [0.75, 15.5],
  [1, 19.9],
];

/** Phone frame sequence (see /public/seq/hero) and how the crop pans while he falls. */
const FRAMES: Frames = { dir: "/seq/hero", count: 48, duration: 20 };
const FOCUS_X: readonly FocusStop[] = [
  [0, 55],
  [0.5, 47],
  [0.75, 47],
  [1, 52],
];

function onProgress(p: number, root: HTMLElement, mobile: boolean) {
  const intro = root.querySelector<HTMLElement>("[data-intro]");
  const outro = root.querySelector<HTMLElement>("[data-outro]");
  const shade = root.querySelector<HTMLElement>("[data-shade]");
  const outroShade = root.querySelector<HTMLElement>("[data-outro-shade]");

  if (shade) shade.style.opacity = String(mobile ? 1 - clamp((p - 0.04) / 0.1) : 1);
  if (outroShade) outroShade.style.opacity = String(mobile ? clamp((p - 0.86) / 0.08) : 0);

  if (intro) {
    const t = clamp(p / 0.1);
    intro.style.opacity = String(1 - t);
    intro.style.transform = `translateY(${-t * 60}px)`;
    intro.style.pointerEvents = t > 0.8 ? "none" : "auto";
  }
  if (outro) {
    const t = clamp((p - 0.88) / 0.08);
    outro.style.opacity = String(t);
    outro.style.transform = `translateY(${(1 - t) * 30}px)`;
  }
}

export default function VideoHero() {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let played = false;
    const ctx = gsap.context(() => {
      gsap.set(".h-in", { yPercent: 115 });
      gsap.set(".h-fade", { opacity: 0, y: 24 });

      const play = () => {
        if (played) return;
        played = true;
        gsap.to(".h-in", { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.12 });
        gsap.to(".h-fade", { opacity: 1, y: 0, duration: 1, delay: 0.35, stagger: 0.12 });
      };
      window.addEventListener("preloader:done", play);
      if ((window as Window & { __preDone?: boolean }).__preDone) play();
      const t = setTimeout(play, 6000);

      return () => {
        window.removeEventListener("preloader:done", play);
        clearTimeout(t);
      };
    }, scope);
    return () => ctx.revert();
  }, []);

  return (
    <ScrubSection
      id="top"
      src="/videos/hero.mp4"
      poster="/images/hero_poster.jpg"
      distance={6}
      stops={STOPS}
      frames={FRAMES}
      focusX={FOCUS_X}
      mobileDistance={4}
      focusY={22}
      priority
      onProgress={onProgress}
    >
      <div
        data-shade
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-night/85 via-night/45 to-transparent md:hidden"
      />

      <div
        data-outro-shade
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-night/90 via-night/55 to-transparent opacity-0 md:hidden"
      />

      <div ref={scope} className="pointer-events-none absolute inset-0 z-20">
        {/* Intro: visible when the page opens, fades out on first scroll */}
        <div className="absolute inset-x-6 bottom-20 md:inset-x-auto md:bottom-auto md:left-[5vw] md:top-1/2 md:w-[34vw] md:-translate-y-1/2">
          <div data-intro className="pointer-events-auto text-white md:text-night">
            <p className="h-fade mb-4 text-sm text-white/85 md:text-night/70">
              Full-Stack Software Developer
            </p>
            <h1 className="font-display text-[clamp(2.4rem,3.7vw,4.4rem)] font-bold leading-[1.02] tracking-tight">
              <span className="block overflow-hidden py-[0.06em]">
                <span className="h-in block">I Build Modern</span>
              </span>
              <span className="block overflow-hidden py-[0.06em]">
                <span className="h-in block">Web Experiences</span>
              </span>
            </h1>
            <p className="h-fade mt-5 max-w-md text-base text-white/85 md:text-night/75">
              I’m Shaharyar Khan from Karachi. I build secure, fast business software and websites
              with React, Next.js and ASP.NET Core.
            </p>
            <div className="h-fade mt-7 flex flex-wrap gap-3">
              <a
                href="#work"
                className="rounded-full bg-coral px-7 py-3 font-medium text-white transition hover:brightness-110"
              >
                View my projects
              </a>
              <a
                href="/Shaharyar_Khan_CV.pdf"
                download
                className="rounded-full border border-white/60 px-7 py-3 font-medium text-white transition hover:bg-white hover:text-night md:border-night/40 md:text-night md:hover:bg-night md:hover:text-white"
              >
                Download CV
              </a>
            </div>
          </div>
        </div>

        {/* Outro: appears when he lands at his desk (scroll only) */}
        <div className="absolute inset-x-6 bottom-16 md:inset-x-auto md:bottom-auto md:left-[5vw] md:top-1/2 md:w-[34vw] md:-translate-y-1/2">
          <div data-outro className="text-white opacity-0 md:text-night">
            <p className="font-display text-[clamp(1.9rem,3.4vw,3.8rem)] font-bold leading-[1.05]">
              Hi, I’m Shaharyar.
            </p>
            <p className="mt-3 max-w-sm text-white/85 md:mt-4 md:text-night/70">
              I turn business problems into software that works. Keep scrolling to see how.
            </p>
          </div>
        </div>

        <div className="absolute bottom-8 left-6 hidden items-center gap-3 text-sm text-night/70 md:left-[5vw] md:flex">
          <span className="h-10 w-px bg-night/50" />
          Scroll to explore
        </div>
      </div>
    </ScrubSection>
  );
}