"use client";

import Link from "next/link";
import { TrendingUp, Maximize2, Repeat, Handshake, ArrowUpRight } from "lucide-react";
import { Counter, Reveal } from "@/components/motion-primitives";
import { SectionIntro } from "@/components/site/SectionIntro";
import { usePartnerForm } from "@/components/partner-form";

const VALUE = [
  { icon: TrendingUp, title: "Revenu non-aéronautique", desc: "Un service à forte marge qui augmente la valeur générée par passager." },
  { icon: Maximize2, title: "Chaque m² optimisé", desc: "Des modules de quelques m², rentables même en zone à forte valeur foncière." },
  { icon: Repeat, title: "Modèle agile", desc: "On ajuste le parc selon le flux. Loyer fixe ou redevance proportionnelle au CA." },
  { icon: Handshake, title: "Différenciation", desc: "Un service de bien-être qui renforce l'attractivité et l'image du terminal." },
];

export function Partners() {
  const { open } = usePartnerForm();
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-28 md:py-40">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <SectionIntro
            index="08"
            label="Aéroports & compagnies"
            title={<>Devenez partenaire <span className="accent-italic text-amber-400">de croissance.</span></>}
            lead="WeCap's s'implante en complément de votre offre, sans risque lourd, et transforme le temps d'attente en valeur — pour vos passagers comme pour votre plateforme."
          />
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button onClick={() => open()} className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-transform hover:scale-[1.02]">
              <Handshake className="size-4" /> Devenir partenaire
            </button>
            <Link href="/partenaires" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-cream transition-colors hover:border-amber-500/50 hover:text-amber-300">
              Voir l&rsquo;offre B2B <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 flex gap-12">
            <div>
              <p className="font-heading text-4xl font-medium text-cream"><Counter to={4} /></p>
              <p className="mt-1 text-xs text-mist">hubs français ciblés</p>
            </div>
            <div>
              <p className="font-heading text-4xl font-medium text-cream"><Counter to={12} /></p>
              <p className="mt-1 text-xs text-mist">capsules au lancement</p>
            </div>
          </div>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-2">
          {VALUE.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="h-full bg-navy-900 p-7">
                <v.icon className="size-5 text-amber-400" strokeWidth={1.5} />
                <h3 className="mt-4 font-heading text-lg text-cream">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
