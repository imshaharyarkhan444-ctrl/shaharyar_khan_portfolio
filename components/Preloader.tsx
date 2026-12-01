"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type W = Window & { __preDone?: boolean };

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("pre-seen") === "1";
    } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const finish = () => {
      (window as W).__preDone = true;
      window.dispatchEvent(new Event("preloader:done"));
    };

    if (seen || reduced) {
      finish();
      const t = gsap.to(root.current, {
        yPercent: -100,
        duration: 0.6,
        ease: "power4.inOut",
        onComplete: () => setDone(true),
      });
      return () => {
        t.kill();
      };
    }

    document.documentElement.style.overflow = "hidden";
    const counter = { v: 0 };

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          onComplete: () => {
            document.documentElement.style.overflow = "";
            try {
              sessionStorage.setItem("pre-seen", "1");
            } catch {}
            finish();
            setDone(true);
          },
        })
        .to(counter, {
          v: 100,
          duration: 1.8,
          ease: "power2.inOut",
          onUpdate: () => {
            if (num.current) num.current.textContent = String(Math.round(counter.v));
            if (bar.current) bar.current.style.width = counter.v + "%";
          },
        })
        .to(".pre-in", {
          yPercent: -120,
          opacity: 0,
          duration: 0.6,
          ease: "power3.in",
          stagger: 0.08,
        }, "+=0.1")
        .to(root.current, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "-=0.2");
    }, root);

    return () => {
      ctx.revert();
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      className="pre-failsafe fixed inset-0 z-[100] flex flex-col justify-between bg-night p-6 md:p-10"
    >
      <div className="pre-in font-display text-sm text-white/70">
        Shaharyar Khan | Full-Stack Developer
      </div>
      <div>
        <div className="pre-in font-display text-[26vw] font-bold leading-none md:text-[18vw]">
          <span ref={num}>0</span>
          <span className="text-orchid">%</span>
        </div>
        <div className="pre-in mt-4 h-[3px] w-full bg-white/10">
          <div
            ref={bar}
            className="h-full w-0 bg-gradient-to-r from-slate via-orchid to-coral"
          />
        </div>
      </div>
    </div>
  );
}