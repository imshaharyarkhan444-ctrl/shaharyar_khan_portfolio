"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { software } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

type Item = (typeof software)[number];

/* ------------------------------------------------------------------ */
/* Screenshot gallery inside each card                                 */
/* ------------------------------------------------------------------ */

function Gallery({ item, onOpen }: { item: Item; onOpen: (i: number) => void }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const shots = item.shots;

  useEffect(() => {
    if (shots.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const t = setInterval(() => setI((v) => (v + 1) % shots.length), 3800);
    return () => clearInterval(t);
  }, [shots.length, paused, i]);

  if (!shots.length) {
    return (
      <div className="grid min-h-[200px] place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-slate to-orchid/50 p-6 text-center">
        <p className="font-display text-xl font-bold">Screens coming soon</p>
      </div>
    );
  }

  return (
    <div
      className="flex min-h-0 min-w-0 flex-col gap-3 md:h-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <button
        type="button"
        onClick={() => onOpen(i)}
        aria-label={`Enlarge ${shots[i].label}`}
        className="group relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-night md:aspect-auto md:min-h-0 md:flex-1"
      >
        {shots.map((s, k) => (
          <Image
            key={s.src}
            src={s.src}
            alt={`${item.name}: ${s.label}`}
            fill
            sizes="(min-width: 768px) 55vw, 92vw"
            className={`object-contain transition-opacity duration-700 ${
              k === i ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <span className="absolute bottom-2 left-2 max-w-[70%] truncate rounded-full bg-night/80 px-3 py-1 text-xs backdrop-blur md:bottom-3 md:left-3">
          {shots[i].label}
        </span>

        <span className="absolute right-2 top-2 rounded-full bg-coral px-3 py-1 text-xs font-medium text-white md:right-3 md:top-3">
          <span className="md:hidden">Tap to enlarge</span>
          <span className="hidden md:inline">Click to enlarge</span>
        </span>
      </button>

      <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {shots.map((s, k) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setI(k)}
            aria-label={`Show ${s.label}`}
            aria-current={k === i}
            className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition ${
              k === i ? "border-coral" : "border-white/15 opacity-60 hover:opacity-100"
            }`}
          >
            <Image src={s.src} alt="" fill sizes="80px" className="object-cover object-top" />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Full-screen viewer                                                  */
/* ------------------------------------------------------------------ */

function Modal({ item, start, onClose }: { item: Item; start: number; onClose: () => void }) {
  const [i, setI] = useState(start);
  const shots = item.shots;
  const n = shots.length;
  const touchX = useRef(0);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const go = useCallback(
    (d: number) => {
      if (n) setI((v) => (v + d + n) % n);
    },
    [n]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);

    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeBtn.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [go, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} details`}
      data-lenis-prevent
      className="fixed inset-0 z-[90] flex h-dvh flex-col overflow-y-auto overscroll-contain bg-night/95 backdrop-blur-md lg:flex-row lg:overflow-hidden"
    >
      <button
        ref={closeBtn}
        type="button"
        onClick={onClose}
        className="fixed right-4 top-4 z-20 rounded-full border border-white/40 bg-night/80 px-5 py-2 text-sm font-medium backdrop-blur transition hover:bg-white hover:text-night"
      >
        Close
      </button>

      <div className="flex min-h-[70dvh] flex-1 flex-col gap-3 p-4 pt-16 lg:min-h-0 lg:p-6">
        <div
          className="relative min-h-[45dvh] flex-1 overflow-hidden rounded-2xl border border-white/10 bg-black/40"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}
        >
          {n ? (
            <>
              <Image
                key={shots[i].src}
                src={shots[i].src}
                alt={`${item.name}: ${shots[i].label}`}
                fill
                sizes="100vw"
                quality={90}
                priority
                className="object-contain"
              />

              <span className="absolute bottom-3 left-3 max-w-[60%] truncate rounded-full bg-night/80 px-3 py-1 text-sm backdrop-blur">
                {shots[i].label} · {i + 1} / {n}
              </span>

              <a
                href={shots[i].src}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 rounded-full bg-night/80 px-3 py-1 text-sm backdrop-blur hover:text-coral"
              >
                Open original
              </a>

              {n > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-night/80 text-xl backdrop-blur transition hover:bg-coral"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-night/80 text-xl backdrop-blur transition hover:bg-coral"
                  >
                    →
                  </button>
                </>
              )}
            </>
          ) : (
            <div className="grid h-full place-items-center bg-gradient-to-br from-slate to-orchid/50 font-display text-2xl font-bold">
              Screens coming soon
            </div>
          )}
        </div>

        {n > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {shots.map((s, k) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setI(k)}
                aria-label={`Show ${s.label}`}
                aria-current={k === i}
                className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border transition ${
                  k === i ? "border-coral" : "border-white/15 opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={s.src} alt="" fill sizes="96px" className="object-cover object-top" />
              </button>
            ))}
          </div>
        )}
      </div>

      <aside className="w-full shrink-0 border-t border-white/10 bg-plum p-6 lg:w-[360px] lg:overflow-y-auto lg:border-l lg:border-t-0 lg:pt-20">
        <p className="text-sm text-orchid">
          {item.type}
          {item.client ? ` · ${item.client}` : ""}
        </p>

        <h3 className="mt-2 font-display text-3xl font-bold">{item.name}</h3>
        <p className="mt-4 text-white/75">{item.desc}</p>

        <div className="mt-6 grid grid-cols-2 gap-4">
          {item.metrics.map((m) => (
            <div key={m.l}>
              <p className="font-display text-2xl font-bold text-orchid">{m.v}</p>
              <p className="text-xs text-white/60">{m.l}</p>
            </div>
          ))}
        </div>

        <ul className="mt-6 flex flex-wrap gap-2">
          {item.tags.map((t) => (
            <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80">
              {t}
            </li>
          ))}
        </ul>

        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-coral px-6 py-2.5 text-sm font-medium text-white transition hover:brightness-110"
          >
            Live demo
          </a>
        )}

        <p className="mt-8 hidden text-xs text-white/40 lg:block">Arrow keys to browse, Esc to close.</p>
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function Software() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  const [open, setOpen] = useState<{ item: Item; idx: number } | null>(null);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    const mm = gsap.matchMedia();

    /* Desktop: pinned section, cards travel sideways while you scroll down. */
    mm.add("(min-width: 768px)", () => {
      const el = track.current;
      if (!el) return;

      const dist = () => Math.max(0, el.scrollWidth - document.documentElement.clientWidth);

      gsap.to(el, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
    });

    /* Phones: normal vertical flow. Each card rises in, its screens drift slightly. */
    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);

      cards.forEach((card) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 90%", once: true },
        });

        const shot = card.querySelector<HTMLElement>("[data-shot]");
        if (shot) {
          gsap.fromTo(
            shot,
            { yPercent: 3 },
            {
              yPercent: -3,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        }
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="work"
      ref={root}
      className="relative overflow-x-clip px-0 py-20 md:flex md:h-screen md:flex-col md:justify-center md:gap-8 md:overflow-hidden md:py-0"
    >
      <div className="px-5 pb-8 md:px-10 md:pb-0">
        <h2 className="font-display text-aurora text-[clamp(2rem,5vw,4rem)] font-bold leading-tight">
          Software I’ve built
        </h2>
        <p className="mt-2 max-w-2xl text-white/80">
          Three production systems.
          <span className="md:hidden"> Tap any screen to view it full size.</span>
          <span className="hidden md:inline"> Keep scrolling, and click any screen to view it full size.</span>
        </p>
      </div>

      <div
        ref={track}
        className="flex w-full min-w-0 flex-col gap-6 px-4 md:w-max md:flex-row md:gap-8 md:px-10"
      >
        {software.map((p) => (
          <article
            key={p.name}
            data-card
            className="grid w-full min-w-0 shrink-0 grid-cols-[minmax(0,1fr)] gap-5 rounded-[1.75rem] border border-white/10 bg-plum p-4 sm:p-5 md:h-[70vh] md:max-h-[640px] md:w-[82vw] md:max-w-[1240px] md:grid-cols-[0.8fr_1.2fr] md:gap-8 md:rounded-[2rem] md:p-8"
          >
            <div className="flex min-w-0 flex-col justify-center gap-4">
              <p className="text-sm text-orchid">
                {p.type}
                {p.client ? ` · ${p.client}` : ""}
              </p>

              <h3 className="break-words font-display text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
                {p.name}
              </h3>

              <p className="text-[0.95rem] leading-relaxed text-white/70 md:text-base">{p.desc}</p>

              <div className="grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-3 md:gap-3">
                {p.metrics.map((m) => (
                  <div key={m.l} className="min-w-0">
                    <p className="break-words font-display text-lg font-bold leading-tight text-orchid md:text-2xl">
                      {m.v}
                    </p>
                    <p className="text-xs text-white/60">{m.l}</p>
                  </div>
                ))}
              </div>

              <ul className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-1 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setOpen({ item: p, idx: 0 })}
                  className="rounded-full border border-white/40 px-6 py-2.5 text-sm font-medium transition hover:bg-white hover:text-night"
                >
                  View details
                </button>

                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-coral px-6 py-2.5 text-sm font-medium text-white transition hover:brightness-110"
                  >
                    Live demo
                  </a>
                )}
              </div>
            </div>

                        <div data-shot className="min-w-0 md:h-full md:min-h-0">
              <Gallery item={p} onOpen={(idx) => setOpen({ item: p, idx })} />
            </div>
          </article>
        ))}
      </div>

      <div className="hidden px-10 md:block">
        <div className="h-[3px] w-full bg-white/10">
          <div
            ref={bar}
            className="h-full origin-left scale-x-0 bg-gradient-to-r from-slate via-orchid to-coral"
          />
        </div>
      </div>

      {open && createPortal(<Modal item={open.item} start={open.idx} onClose={close} />, document.body)}
    </section>
  );
}