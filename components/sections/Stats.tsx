import { Counter, Reveal } from "@/components/motion-primitives";

type Stat = { to: number; decimals?: number; prefix?: string; suffix?: string; label: string };

const STATS: Stat[] = [
  { to: 205.8, decimals: 1, suffix: " M", label: "passagers / an en France" },
  { to: 3.6, decimals: 1, prefix: "+", suffix: " %", label: "croissance annuelle du trafic" },
  { to: 22, suffix: " Md", label: "passagers attendus en 2053" },
  { to: 40, suffix: " %", label: "des escales durent plus de 4 h" },
];

export function Stats() {
  return (
    <section className="relative border-y border-white/10 bg-navy-950">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-white/10 px-5 py-16 sm:divide-x lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="px-2 py-6 text-center sm:px-8">
            <div className="font-heading text-5xl font-medium text-cream md:text-6xl">
              <Counter to={s.to} decimals={s.decimals ?? 0} prefix={s.prefix} suffix={s.suffix} />
            </div>
            <p className="mx-auto mt-3 max-w-[14ch] text-sm leading-snug text-mist">{s.label}</p>
          </Reveal>
        ))}
      </div>
      <p className="mx-auto max-w-2xl px-5 pb-10 text-center text-xs tracking-wide text-mist/55">
        Sources : DGAC · GBTA Business Travel Index 2025 · projections de trafic aérien.
      </p>
    </section>
  );
}
