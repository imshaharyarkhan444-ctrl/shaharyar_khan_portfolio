import { marquee, skills } from "@/lib/data";

export default function Skills() {
  const row = [...marquee, ...marquee];
  return (
    <section id="skills" className="overflow-hidden bg-plum py-24 md:py-32">
      <div className="border-y border-white/10 py-6">
        <div className="marquee flex w-max gap-12 font-display text-[clamp(2rem,5vw,4rem)] font-bold text-white/25">
          {row.concat(row).map((t, i) => (
            <span key={i} className={i % 2 ? "text-orchid/60" : ""}>
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="px-6 pt-20 md:px-10">
        <h2 className="mb-10 font-display text-[clamp(2rem,5vw,4rem)] font-bold">Tools I work with</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {skills.map((g) => (
            <div
              key={g.title}
              className="rounded-3xl border border-white/10 bg-night/60 p-7 transition hover:border-orchid/60"
            >
              <h3 className="mb-5 font-display text-2xl font-bold">{g.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/80">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}