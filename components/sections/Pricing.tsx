import Link from "next/link";
import { Check } from "lucide-react";
import { PRICING, PRICE_RULE } from "@/lib/site";
import { Reveal } from "@/components/motion-primitives";
import { SectionIntro } from "@/components/site/SectionIntro";
import { cn } from "@/lib/utils";

function fmtDuration(min: number) {
  if (min < 60) return `${min} min`;
  const h = min / 60;
  return Number.isInteger(h) ? `${h} h` : `${Math.floor(h)} h ${min % 60}`;
}

export function Pricing() {
  return (
    <section id="tarifs" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-28 md:py-40">
      <SectionIntro
        index="07"
        label="Tarifs"
        title={<>Premium, mais <span className="accent-italic text-amber-400">accessible.</span></>}
        lead="Vous payez à l'usage, sans réservation lourde. Bien en dessous d'une nuit d'hôtel — pour un repos au cœur du terminal."
      />

      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 md:grid-cols-3">
        {PRICING.map((tier, i) => {
          const popular = "popular" in tier && tier.popular;
          return (
            <Reveal key={tier.id} delay={i * 0.07}>
              <div className={cn("flex h-full flex-col p-7", popular ? "bg-amber-500/[0.06]" : "bg-navy-900")}>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-heading text-xl text-cream">{tier.name}</h3>
                  {popular && (
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-amber-400">
                      Populaire
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs uppercase tracking-wider text-mist">{fmtDuration(tier.minutes)}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-heading text-5xl font-medium text-cream">{tier.price}</span>
                  <span className="text-lg text-mist">€</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-mist">{tier.blurb}</p>
                <ul className="mt-6 flex-1 space-y-2.5 border-t border-white/10 pt-5">
                  {tier.perks.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-cream/85">
                      <Check className="mt-0.5 size-4 shrink-0 text-amber-400" strokeWidth={1.5} />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/reservation?tier=${tier.id}`}
                  className={cn(
                    "mt-7 rounded-full px-5 py-2.5 text-center text-sm font-medium transition-all hover:opacity-90",
                    popular ? "btn-gold" : "border border-white/15 text-cream hover:border-amber-500/50"
                  )}
                >
                  Réserver
                </Link>
              </div>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-8 text-center text-xs text-mist/55">
        {PRICE_RULE} · Forfaits entreprise & abonnements voyageurs réguliers sur demande.
      </p>
    </section>
  );
}
