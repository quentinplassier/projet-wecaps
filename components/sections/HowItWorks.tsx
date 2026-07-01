import { CalendarCheck, ScanLine, BedDouble } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { SectionIntro } from "@/components/site/SectionIntro";

const STEPS = [
  { icon: CalendarCheck, n: "01", title: "Réservez en ligne", desc: "Aéroport, heure, durée. Paiement sans contact en quelques secondes." },
  { icon: ScanLine, n: "02", title: "Accédez par code", desc: "Un code ou un badge NFC déverrouille la capsule. Aucune file, aucune réception." },
  { icon: BedDouble, n: "03", title: "Reposez-vous", desc: "Réglez la lumière, sécurisez vos affaires, décrochez. Nettoyage après chaque passage." },
];

export function HowItWorks() {
  return (
    <section className="relative border-y border-white/10 bg-navy-950 py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5">
        <SectionIntro
          index="04"
          label="Comment ça marche"
          title={<>Trois gestes, <span className="accent-italic text-amber-400">zéro friction.</span></>}
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="h-full bg-navy-900 p-8">
                <div className="flex items-center justify-between">
                  <s.icon className="size-6 text-amber-400" strokeWidth={1.5} />
                  <span className="font-heading text-3xl text-white/10">{s.n}</span>
                </div>
                <h3 className="mt-6 font-heading text-2xl text-cream">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
