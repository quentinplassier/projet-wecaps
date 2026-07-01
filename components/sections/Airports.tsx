import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { AIRPORTS } from "@/lib/site";
import { Reveal } from "@/components/motion-primitives";
import { SectionIntro } from "@/components/site/SectionIntro";

export function Airports() {
  return (
    <section id="aeroports" className="relative border-y border-white/10 bg-navy-950 py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5">
        <SectionIntro
          index="06"
          label="Où nous trouver"
          title={<>Aujourd&rsquo;hui à Nice. <span className="accent-italic text-amber-400">Demain, plus loin.</span></>}
          lead="Nous démarrons à Nice Côte d'Azur, là où les escales s'étirent et la clientèle est premium. Notre feuille de route nous mène ensuite vers Paris-CDG, Orly et Lyon."
        />

        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {AIRPORTS.map((a, i) => (
            <Reveal key={a.code} delay={i * 0.06}>
              <div className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-6 transition-colors hover:bg-white/[0.02] sm:gap-8">
                <span className="font-heading text-3xl font-medium text-amber-400 sm:text-5xl">{a.code}</span>
                <div>
                  <h3 className="font-heading text-lg text-cream sm:text-xl">{a.name}</h3>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm text-mist">
                    <MapPin className="size-3.5" /> {a.terminal} · {a.note}
                  </p>
                </div>
                {a.status === "open" ? (
                  <span className="flex items-center gap-2 text-xs font-medium text-amber-400">
                    <span className="size-1.5 rounded-full bg-amber-400" />
                    {a.available} dispo
                  </span>
                ) : (
                  <span className="text-xs uppercase tracking-wider text-mist/70">Bientôt</span>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <Link href="/reservation" className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-amber-400 transition-colors hover:text-amber-300">
            Vérifier les disponibilités en temps réel <ArrowUpRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
