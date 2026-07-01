import { Reveal } from "@/components/motion-primitives";
import { SectionIntro } from "@/components/site/SectionIntro";
import { ImageFrame } from "@/components/site/ImageFrame";

const PAINS = [
  { k: "4 h", t: "d'attente moyenne", d: "La durée d'une correspondance dans un grand hub. Du temps subi, pas choisi." },
  { k: "Peu", t: "d'endroits où dormir", d: "Terminaux bruyants, lumière crue, sièges durs. Presque aucune offre ne répond au repos." },
  { k: "∞", t: "hôtel inaccessible", d: "En zone internationale, sortir pour une chambre n'a aucun sens sur 2 heures." },
  { k: "−", t: "énergie & lucidité", d: "Le jet-lag et la fatigue rognent la santé et la performance du voyageur." },
];

export function Concept() {
  return (
    <section id="concept" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-28 md:py-40">
      <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <SectionIntro
            index="01"
            label="Le concept"
            title={
              <>
                Le temps d&rsquo;escale n&rsquo;est plus{" "}
                <span className="accent-italic text-amber-400">du temps perdu.</span>
              </>
            }
            lead="Les aéroports deviennent des lieux de vie. Pourtant, rien ne répond vraiment au besoin n°1 du voyageur fatigué : se reposer. WeCap's transforme une attente subie en une parenthèse de récupération — dormir, recharger, sécuriser ses affaires."
          />
        </div>
        <Reveal delay={0.1}>
          <ImageFrame
            src="/images/terminal-night.jpg"
            alt="Terminal d'aéroport au crépuscule, capsules de repos WeCap's rougeoyant le long des baies vitrées"
            className="aspect-[5/6] w-full"
            caption="Une rangée de capsules WeCap's, lueur chaude au cœur du terminal."
          />
        </Reveal>
      </div>

      <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] sm:grid-cols-2 lg:grid-cols-4">
        {PAINS.map((p, i) => (
          <Reveal key={p.t} delay={i * 0.07}>
            <div className="h-full bg-navy-900 p-7">
              <p className="font-heading text-4xl font-medium text-amber-400">{p.k}</p>
              <p className="mt-2 font-heading text-lg text-cream">{p.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">{p.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
