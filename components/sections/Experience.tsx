import { Reveal } from "@/components/motion-primitives";
import { ImageFrame } from "@/components/site/ImageFrame";

const SENSES = [
  { t: "Le silence", d: "Coque insonorisée. Le brouhaha s'éteint." },
  { t: "La lumière", d: "Une lueur chaude, réglable, qui invite au sommeil." },
  { t: "L'air", d: "Renouvelé en continu, frais et sans odeur." },
];

export function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 overflow-hidden">
      <ImageFrame
        src="/images/capsule-interior.jpg"
        alt="Vue depuis l'intérieur d'une capsule WeCap's : lit en linge, fenêtre ronde sur le tarmac de nuit"
        className="absolute inset-0 h-full w-full"
        rounded="rounded-none"
        sizes="100vw"
        scrim={false}
        priority={false}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/70 to-navy-950/20" />
      <div className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-5 py-28">
        <Reveal>
          <div className="mb-7 flex items-center gap-4">
            <span className="text-xs tabular-nums tracking-[0.3em] text-amber-400/80">03</span>
            <span className="gold-rule h-px w-12" />
            <span className="text-[11px] font-medium uppercase tracking-[0.34em] text-mist">L&rsquo;expérience</span>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="max-w-2xl text-balance text-4xl font-medium leading-[1.04] text-cream md:text-6xl">
            Refermez la porte.{" "}
            <span className="accent-italic text-amber-400">Le terminal disparaît.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-6 max-w-md text-pretty leading-relaxed text-cream/80">
            Quelques mètres carrés à vous, baignés d&rsquo;une lumière douce. On
            s&rsquo;allonge, on respire, on récupère — puis on repart, neuf.
          </p>
        </Reveal>
        <div className="mt-12 grid max-w-2xl gap-px overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-3">
          {SENSES.map((s, i) => (
            <Reveal key={s.t} delay={0.16 + i * 0.08}>
              <div className="h-full bg-navy-950/60 p-6 backdrop-blur-sm">
                <p className="font-heading text-lg text-cream">{s.t}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-mist">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
