"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const links = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Websites", href: "#websites" },
  { label: "Experience", href: "#exp" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { label: "LinkedIn", href: "https://linkedin.com/in/shaharyar-khan-28bba1403" },
  { label: "GitHub", href: "https://github.com/imshaharyarkhan444-ctrl" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(menu.current, { clipPath: "inset(0% 0% 100% 0%)" });
      gsap.set(".menu-link span", { yPercent: 110 });
      tl.current = gsap
        .timeline({ paused: true })
        .to(menu.current, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.9,
          ease: "power4.inOut",
        })
        .to(
          ".menu-link span",
          {
            yPercent: 0,
            duration: 0.8,
            stagger: 0.07,
            ease: "power4.out",
          },
          "-=0.4"
        )
        .from(
          ".menu-meta",
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.1,
          },
          "-=0.5"
        );
    }, menu);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (open) tl.current?.timeScale(1).play();
    else tl.current?.timeScale(1.6).reverse();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[70] flex items-center justify-between px-5 py-3 text-white max-md:bg-night/55 max-md:backdrop-blur-lg md:px-10 md:py-5 md:mix-blend-difference">
        <a href="#top" className="font-display text-2xl font-bold tracking-tight">
          SK
        </a>
        <button
          suppressHydrationWarning
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="site-menu"
          className="rounded-full border border-white/50 px-5 py-2 text-sm font-medium transition hover:bg-white hover:text-black"
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>

      <div
        id="site-menu"
        ref={menu}
        inert={!open}
        data-lenis-prevent
        className="fixed inset-0 z-[60] flex h-dvh flex-col justify-between overflow-hidden bg-night px-6 pb-8 pt-28 md:px-10"
      >
        <div className="pointer-events-none absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-orchid/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-coral/20 blur-3xl" />

        <nav className="relative flex flex-col">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="menu-link block overflow-hidden py-1 font-display text-[min(12vw,9vh)] font-bold leading-[1.05] transition-colors hover:text-orchid"
            >
              <span className="block">{l.label}</span>
            </a>
          ))}
        </nav>

        <div className="relative flex flex-col gap-4 text-sm text-white/70 md:flex-row md:items-end md:justify-between">
          <div className="menu-meta">
            <p className="text-white/50">Email</p>
            <a href="mailto:imshaharyar.khan444@gmail.com" className="hover:text-coral">
              imshaharyar.khan444@gmail.com
            </a>
          </div>
          <div className="menu-meta flex gap-6">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-coral"
              >
                {s.label}
              </a>
            ))}
          </div>
          <p className="menu-meta text-white/50">Karachi, Pakistan</p>
        </div>
      </div>
    </>
  );
}