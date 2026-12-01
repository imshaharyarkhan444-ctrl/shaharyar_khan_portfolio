"use client";

import Image from "next/image";
import { useState } from "react";
import { sites } from "@/lib/data";

const cats = ["All", "Food", "Beauty", "Dental", "Business"];

function SiteCard({ s }: { s: (typeof sites)[number] }) {
  const [ok, setOk] = useState(true);
  const host = s.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <a
      href={s.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-3xl border border-white/10 bg-night transition hover:-translate-y-1 hover:border-orchid/60"
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <i className="h-2.5 w-2.5 rounded-full bg-coral" />
        <i className="h-2.5 w-2.5 rounded-full bg-orchid" />
        <i className="h-2.5 w-2.5 rounded-full bg-slate" />
        <span className="ml-3 truncate text-xs text-white/50">{host}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-plum">
        {ok ? (
          <Image
            src={`/images/sites/${s.slug}.jpg`}
            alt={`${s.name} website preview`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            onError={() => setOk(false)}
            className="object-cover object-top transition-[object-position] duration-[5000ms] ease-linear group-hover:object-bottom"
          />
        ) : (
          <div className="grid h-full place-items-center bg-gradient-to-br from-slate to-orchid/60 p-4 text-center font-display text-xl font-bold">
            {s.name}
          </div>
        )}
      </div>
      <div className="flex items-start justify-between gap-3 p-5">
        <div>
          <h3 className="font-display text-lg font-bold">{s.name}</h3>
          <p className="mt-1 text-sm text-white/60">{s.note}</p>
        </div>
        <span className="shrink-0 rounded-full border border-white/20 px-3 py-1 text-xs text-white/70 transition group-hover:border-coral group-hover:bg-coral group-hover:text-white">
          Visit
        </span>
      </div>
    </a>
  );
}

export default function Websites() {
  const [cat, setCat] = useState("All");
  const [all, setAll] = useState(false);
  const list = sites.filter((s) => cat === "All" || s.cat === cat);
  const shown = all ? list : list.slice(0, 9);

  return (
    <section id="websites" className="bg-plum px-6 py-28 md:px-10 md:py-40">
      <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-bold">Websites I’ve built</h2>
      <p className="mt-2 max-w-xl text-white/70">
        {sites.length} live websites for restaurants, salons, clinics and businesses. Hover a card to
        scroll the page, click to open the live site.
      </p>

      <div className="mb-10 mt-8 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className={`rounded-full border px-5 py-2 text-sm transition ${
              cat === c
                ? "border-coral bg-coral text-white"
                : "border-white/20 text-white/70 hover:border-white/50"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((s) => (
          <SiteCard key={s.slug} s={s} />
        ))}
      </div>

      {!all && list.length > 9 && (
        <div className="mt-12 text-center">
          <button
            onClick={() => setAll(true)}
            className="rounded-full border border-white/30 px-8 py-3 transition hover:bg-white hover:text-night"
          >
            Show all {list.length} websites
          </button>
        </div>
      )}
    </section>
  );
}