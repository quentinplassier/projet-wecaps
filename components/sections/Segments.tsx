import { Briefcase, Luggage, Baby, Plane } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { SectionIntro } from "@/components/site/SectionIntro";

const SEGMENTS = [
  { icon: Briefcase, tag: "Cœur de cible", title: "Voyageurs d'affaires", desc: "Cadres et dirigeants en correspondance. Le repos est un investissement dans leur efficacité.", points: ["~4,5 voyages pro / an", "Confidentialité & productivité", "Pouvoir d'achat élevé"] },
  { icon: Luggage, tag: "Secondaire", title: "Touristes long-courriers", desc: "Vacanciers face au jet-lag et aux vols de nuit, sensibles au confort et aux offres packagées.", points: ["Détente en transit", "Formules & promotions", "Rapport qualité / prix"] },
  { icon: Baby, tag: "Secondaire", title: "Familles en transit", desc: "Parents en quête d'un espace sûr et calme pour souffler à tour de rôle entre deux vols.", points: ["Une capsule par personne", "Repos à tour de rôle", "Moins de stress"] },
  { icon: Plane, tag: "B2B contractuel", title: "Équipages aériens", desc: "Personnels navigants en layover. Demande régulière, normée et contractualisable.", points: ["Repos certifié", "Réservation last-minute", "Occupation heures creuses"] },
];

export function Segments() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-28 md:py-40">
      <SectionIntro
        index="05"
        label="À qui s'adresse WeCap's"
        title={<>Une réponse à une <span className="accent-italic text-amber-400">fatigue structurelle.</span></>}
        lead="Quatre publics, un même besoin : récupérer vite, bien, en sécurité — de quoi assurer une demande récurrente et peu saisonnière."
      />
      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 md:grid-cols-2 lg:grid-cols-4">
        {SEGMENTS.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.07}>
            <div className="flex h-full flex-col bg-navy-900 p-7">
              <div className="flex items-center justify-between">
                <s.icon className="size-6 text-amber-400" strokeWidth={1.5} />
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-mist">{s.tag}</span>
              </div>
              <h3 className="mt-6 font-heading text-xl text-cream">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{s.desc}</p>
              <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                {s.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5 text-xs text-mist">
                    <span className="h-px w-3 bg-amber-400/70" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
