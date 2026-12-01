"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** [scroll progress 0..1, video second]. Lets slow parts of a video use less scroll. */
export type Stop = readonly [progress: number, seconds: number];
/** [scroll progress 0..1, horizontal focus in %]. Pans the crop on phones. */
export type FocusStop = readonly [progress: number, x: number];
/** Frame sequence used on phones instead of the video (see /public/seq). */
export type Frames = { dir: string; count: number; duration: number };

type Props = {
  id?: string;
  src: string;
  poster: string;
  /** Scroll length in screen heights on desktop. */
  distance?: number;
  /** Scroll length in screen heights on phones. */
  mobileDistance?: number;
  /** Load right away (hero). Other sections load when they are close. */
  priority?: boolean;
  /** Optional map from scroll progress to video time. Linear when omitted. */
  stops?: readonly Stop[];
  /** Phone frame sequence. Without it phones just get the poster. */
  frames?: Frames;
  /** Horizontal crop on phones, as scroll-progress stops. */
  focusX?: readonly FocusStop[];
  /** Vertical crop: 0 keeps the top of the video, 100 keeps the bottom. */
  focusY?: number;
  className?: string;
  onProgress?: (progress: number, root: HTMLElement, mobile: boolean) => void;
  children?: ReactNode;
};

const SMOOTHING = 0.2;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function timeAt(p: number, stops: readonly Stop[] | undefined, max: number) {
  if (!stops || stops.length < 2) return p * max;
  let t = stops[stops.length - 1][1];
  if (p <= stops[0][0]) {
    t = stops[0][1];
  } else {
    for (let i = 1; i < stops.length; i++) {
      const [p1, t1] = stops[i];
      if (p <= p1) {
        const [p0, t0] = stops[i - 1];
        t = t0 + ((p - p0) / (p1 - p0 || 1)) * (t1 - t0);
        break;
      }
    }
  }
  return Math.min(Math.max(t, 0), max);
}

function focusAt(p: number, stops: readonly FocusStop[] | undefined) {
  if (!stops || !stops.length) return 50;
  if (p <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) {
    const [p1, x1] = stops[i];
    if (p <= p1) {
      const [p0, x0] = stops[i - 1];
      return x0 + ((p - p0) / (p1 - p0 || 1)) * (x1 - x0);
    }
  }
  return stops[stops.length - 1][1];
}

/**
 * Full-screen scroll scene.
 *
 * Layout: a tall wrapper (its height is the scroll length) holding a `sticky`
 * full-screen stage. This is pure CSS, so there are no GSAP pin-spacers and
 * therefore no width or jump bugs on phones when the address bar moves.
 *
 * Desktop: scrubs a video (downloaded into memory first, so seeking never waits).
 * Phones:  scrubs a light frame sequence on a canvas (smooth on iOS and Android).
 * "Reduced motion" users get the static poster only.
 *
 * Pass `stops`, `frames` and `focusX` as module-level constants.
 */
export default function ScrubSection({
  id,
  src,
  poster,
  distance = 4,
  mobileDistance = 3,
  priority = false,
  stops,
  frames,
  focusX,
  focusY = 50,
  className = "",
  onProgress,
  children,
}: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const callback = useRef(onProgress);
  const [ready, setReady] = useState(false);
  const [seqReady, setSeqReady] = useState(false);

  useEffect(() => {
    callback.current = onProgress;
  });

  useEffect(() => {
    const trigger = wrap.current;
    const section = stage.current;
    const vid = video.current;
    const cv = canvas.current;
    if (!trigger || !section || !vid) return;

    const mm = gsap.matchMedia();

    /* ---------------- Desktop: video scrub ---------------- */
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      let duration = 0;
      let target = 0;
      let current = 0;
      let loaded = false;
      let objectUrl = "";
      const controller = new AbortController();

      const load = async () => {
        if (loaded) return;
        loaded = true;
        try {
          const res = await fetch(src, { signal: controller.signal });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          objectUrl = URL.createObjectURL(await res.blob());
          vid.src = objectUrl;
        } catch {
          if (controller.signal.aborted) return;
          vid.src = src;
        }
      };

      const maxTime = () => Math.max(0, duration - 0.05);

      const onMeta = () => {
        duration = vid.duration || 0;
        target = timeAt(scene.progress, stops, maxTime());
      };
      const onData = () => {
        setReady(true);
        // Safari only paints seeked frames after the video has played once.
        vid.play().then(() => vid.pause()).catch(() => {});
      };
      const onError = () => {
        if (process.env.NODE_ENV !== "production") {
          console.warn(`[ScrubSection] Could not load ${src}. Check the file name in /public/videos.`);
        }
      };
      vid.addEventListener("loadedmetadata", onMeta);
      vid.addEventListener("loadeddata", onData);
      vid.addEventListener("error", onError);

      section.dataset.scrub = "on";

      const scene = ScrollTrigger.create({
        trigger,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          target = timeAt(self.progress, stops, maxTime());
          callback.current?.(self.progress, section, false);
        },
      });

      if (priority) {
        void load();
      } else {
        ScrollTrigger.create({
          trigger,
          start: "top bottom+=250%",
          end: "max",
          onToggle: (self) => {
            if (self.isActive) void load();
          },
        });
      }

      const tick = () => {
        if (!duration) return;
        current += (target - current) * SMOOTHING;
        if (Math.abs(target - current) < 0.01) current = target;
        if (!vid.seeking && Math.abs(vid.currentTime - current) > 0.02) {
          vid.currentTime = current;
        }
      };
      gsap.ticker.add(tick);
      callback.current?.(scene.progress, section, false);

      return () => {
        controller.abort();
        gsap.ticker.remove(tick);
        vid.removeEventListener("loadedmetadata", onMeta);
        vid.removeEventListener("loadeddata", onData);
        vid.removeEventListener("error", onError);
        vid.pause();
        vid.removeAttribute("src");
        vid.load();
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        delete section.dataset.scrub;
      };
    });

    /* ---------------- Phones: frame sequence on canvas ---------------- */
    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      if (!frames || !cv) return;
      const g = cv.getContext("2d");
      if (!g) return;

      const { dir, count, duration } = frames;
      const imgs: (HTMLImageElement | undefined)[] = new Array(count);
      let started = false;
      let dirty = true;
      let target = 0;
      let current = 0;

      // Coarse to fine, so a rough animation exists after the first few files.
      const order: number[] = [];
      const seen = new Set<number>();
      for (const step of [12, 6, 3, 1]) {
        for (let i = 0; i < count; i += step) {
          if (!seen.has(i)) {
            seen.add(i);
            order.push(i);
          }
        }
      }
      if (!seen.has(count - 1)) order.splice(1, 0, count - 1);

      const loadAll = () => {
        if (started) return;
        started = true;
        order.forEach((i) => {
          const im = new window.Image();
          im.decoding = "async";
          im.onload = () => {
            imgs[i] = im;
            dirty = true;
            if (i === 0) setSeqReady(true);
          };
          im.src = `${dir}/${String(i + 1).padStart(3, "0")}.webp`;
        });
      };

      const nearest = (i: number) => {
        for (let d = 0; d < count; d++) {
          const a = imgs[i - d];
          if (a) return a;
          const b = imgs[i + d];
          if (b) return b;
        }
        return undefined;
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.round(cv.clientWidth * dpr);
        const h = Math.round(cv.clientHeight * dpr);
        if (!w || !h) return;
        if (Math.abs(cv.width - w) > 1 || Math.abs(cv.height - h) > 1) {
          cv.width = w;
          cv.height = h;
          dirty = true;
        }
      };
      const ro = new ResizeObserver(resize);
      ro.observe(cv);
      resize();

      const fy = focusY / 100;
      const draw = () => {
        const w = cv.width;
        const h = cv.height;
        if (!w || !h) return;
        const seconds = timeAt(current, stops, duration);
        const pos = clamp01(seconds / duration) * (count - 1);
        const i0 = Math.floor(pos);
        const a = pos - i0;
        const i1 = Math.min(count - 1, i0 + 1);
        const fx = focusAt(current, focusX) / 100;
        const zoom = 1 + current * 0.06;

        const put = (im: HTMLImageElement | undefined, alpha: number) => {
          if (!im || alpha <= 0) return;
          const s = Math.max(w / im.naturalWidth, h / im.naturalHeight) * zoom;
          const dw = im.naturalWidth * s;
          const dh = im.naturalHeight * s;
          g.globalAlpha = alpha;
          g.drawImage(im, (w - dw) * fx, (h - dh) * fy, dw, dh);
        };
        g.globalAlpha = 1;
        put(nearest(i0), 1);
        if (a > 0.02) put(nearest(i1), a);
        g.globalAlpha = 1;
      };

      section.dataset.scrub = "on";

      const scene = ScrollTrigger.create({
        trigger,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          target = self.progress;
          callback.current?.(self.progress, section, true);
        },
      });

      if (priority) {
        loadAll();
      } else {
        ScrollTrigger.create({
          trigger,
          start: "top bottom+=200%",
          end: "max",
          onToggle: (self) => {
            if (self.isActive) loadAll();
          },
        });
      }

      const tick = () => {
        const diff = target - current;
        if (Math.abs(diff) > 0.0004) {
          current += diff * 0.18;
          dirty = true;
        } else if (diff !== 0) {
          current = target;
          dirty = true;
        }
        if (dirty) {
          dirty = false;
          draw();
        }
      };
      gsap.ticker.add(tick);
      callback.current?.(scene.progress, section, true);

      return () => {
        gsap.ticker.remove(tick);
        ro.disconnect();
        delete section.dataset.scrub;
        setSeqReady(false);
      };
    });

    return () => mm.revert();
  }, [src, priority, stops, frames, focusX, focusY]);

  const vars = {
    "--d": distance + 1,
    "--m": mobileDistance + 1,
    "--fx": `${focusAt(0, focusX)}%`,
    "--fy": `${focusY}%`,
  } as CSSProperties;

  return (
    <div
      id={id}
      ref={wrap}
      style={vars}
      className="relative h-[calc(var(--m)*100svh)] md:h-[calc(var(--d)*100svh)] motion-reduce:h-dvh"
    >
      <section
        ref={stage}
        className={`group sticky top-0 h-dvh w-full overflow-hidden bg-night ${className}`}
      >
        <Image
          src={poster}
          alt=""
          fill
          priority={priority}
          sizes="100vw"
          className="object-cover [object-position:var(--fx)_var(--fy)] md:[object-position:50%_var(--fy)]"
        />
        <canvas
          ref={canvas}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full transition-opacity duration-500 md:hidden ${
            seqReady ? "opacity-100" : "opacity-0"
          }`}
        />
        <video
          ref={video}
          muted
          playsInline
          preload="none"
          tabIndex={-1}
          aria-hidden="true"
          className={`absolute inset-0 hidden h-full w-full object-cover [object-position:50%_var(--fy)] transition-opacity duration-500 md:block ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        />
        {children}
      </section>
    </div>
  );
}