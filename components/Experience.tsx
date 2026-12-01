"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".exp-line", {
        scaleY: 0,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: { trigger: ".exp-list", start: "top 70%", end: "bottom 70%", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>(".exp-item").forEach((el, i) => {
        gsap.from(el, {
          x: i % 2 ? 80 : -80,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="exp" ref={root} className="bg-night px-6 py-28 md:px-10 md:py-40">
      <h2 className="mb-14 max-w-3xl font-display text-[clamp(2rem,5vw,4rem)] font-bold">
        Where I’ve made an impact
      </h2>
      <div className="exp-list relative max-w-3xl space-y-12 pl-8">
        <span className="exp-line absolute left-0 top-1 h-full w-0.5 bg-gradient-to-b from-orchid to-coral" />
        {experience.map((e) => (
          <div key={e.role} className="exp-item relative">
            <span className="absolute -left-[37px] top-2 h-3.5 w-3.5 rounded-full bg-coral ring-4 ring-night" />
            <p className="text-sm text-orchid">{e.when}</p>
            <h3 className="mt-1 font-display text-2xl font-bold">{e.role}</h3>
            <p className="text-white/60">{e.org}</p>
            <p className="mt-3 text-white/75">{e.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}