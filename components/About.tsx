"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stats } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

const text =
  "I turn business problems into secure, fast web apps. From billing ERPs to HR and payroll platforms, I own the whole cycle: requirements, database design, code, deployment and client handover.";

export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".w",
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ".about-text", start: "top 80%", end: "bottom 45%", scrub: true },
        }
      );

      document.querySelectorAll<HTMLElement>("[data-n]").forEach((el) => {
        const target = Number(el.dataset.n);
        const o = { v: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () =>
            gsap.to(o, {
              v: target,
              duration: 1.6,
              ease: "power2.out",
              onUpdate: () => (el.textContent = String(Math.round(o.v))),
            }),
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={root} className="bg-night px-6 py-28 md:px-10 md:py-40">
      <p className="mb-8 text-white/60">About me</p>
      <p className="about-text max-w-5xl font-display text-[clamp(1.45rem,4.2vw,3.6rem)] font-bold leading-[1.15]">
        {text.split(" ").map((w, i) => (
          <span key={i} className="w mr-[0.25em] inline-block">
            {w}
          </span>
        ))}
      </p>

      <div className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
                    <div key={s.label} className="min-w-0 rounded-3xl border border-white/10 bg-plum/60 p-5 md:p-6">
            <div className="whitespace-nowrap font-display text-[clamp(1.75rem,8.5vw,3rem)] font-bold leading-none text-orchid md:text-5xl">
              <span data-n={s.n}>0</span>
              {s.suffix}
            </div>
            <p className="mt-2 text-sm text-white/70">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}