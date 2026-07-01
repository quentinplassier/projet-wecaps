"use client";

import { Building2, Handshake, Maximize2, PlaneTakeoff, Repeat, TrendingUp, Zap } from "lucide-react";
import { Counter, Reveal } from "@/components/motion-primitives";
import { SectionIntro } from "@/components/site/SectionIntro";
import { usePartnerForm } from "@/components/partner-form";

type Econ = { to?: number; display?: string; suffix?: string; label: string; sub: string };

const ECONOMICS: Econ[] = [
  { to: 1452, suffix: " €", label: "LMG ADP / m² / an", sub: "Roissy-CDG & Orly" },
  { to: 535, suffix: " €", label: "Location Nice / m² / an", sub: "3e aéroport international FR" },
  { display: "10–20 %", label: "Redevance sur CA", sub: "alternative au loyer fixe" },
  { to: 12, label: "capsules au lancement", sub: "parc modulable à la demande" },
];

const BRINGS = [
  { icon: Maximize2, title: "Empreinte minimale", desc: "Des modules de quelques m² qui rentabilisent les zones à forte valeur foncière." },
  { icon: Zap, title: "100 % automatisé", desc: "Réservation, paiement et accès digitalisés : aucune charge d'exploitation lourde." },
  { icon: Repeat, title: "Modulable à la demande", desc: "On ajoute ou retire des capsules selon le flux, sans toucher à votre infrastructure." },
  { icon: Handshake, title: "Image premium", desc: "Un service de bien-être différenciant qui valorise l'expérience passager." },
];

const PROCESS = [
  { n: "01", title: "Étude d'implantation", desc: "On analyse ensemble votre trafic, vos zones de transit et les emplacements à fort potentiel." },
  { n: "02", title: "Contractualisation", desc: "Loyer minimum garanti ou redevance proportionnelle au CA : un cadre souple, adapté au lancement." },
  { n: "03", title: "Déploiement express", desc: "Capsules livrées, personnalisées et mises en service rapidement, maintenance et nettoyage assurés." },
];

export function PartnersPage() {
  const { open } = usePartnerForm();
  return (
    <div className="pt-32 md:pt-44">
      {/* Hero */}
      <header className="relative mx-auto max-w-4xl px-5 text-center">
        <div className="halo left-1/2 top-0 size-[30rem] -translate-x-1/2 bg-amber-500/10" />
        <Reveal>
          <div className="mb-7 flex items-center justify-center gap-4">
            <span className="gold-rule h-px w-10" />
            <span className="text-[11px] font-medium uppercase tracking-[0.34em] text-mist">Partenariats B2B</span>
            <span className="gold-rule h-px w-10" />
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="text-balance text-4xl font-medium leading-[1.05] text-cream md:text-7xl">
            Faisons croître WeCap&rsquo;s <span className="accent-italic text-amber-400">ensemble.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-mist md:text-lg">
            Aéroports, compagnies aériennes, foncières : transformez le temps d&rsquo;attente de
            vos passagers en valeur — pour eux, et pour votre performance économique.
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <button onClick={() => open("Partenariat WeCap's — aéroport / compagnie")} className="btn-gold mt-9 inline-flex items-center gap-2 rounded-full px-8 py-4 font-medium transition-transform hover:scale-[1.02]">
            <Handshake className="size-5" /> Discuter d&rsquo;un partenariat
          </button>
        </Reveal>
      </header>

      {/* Économie */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {ECONOMICS.map((e, i) => (
            <Reveal key={e.label} delay={i * 0.07}>
              <div className="h-full bg-navy-900 p-7 text-center">
                <p className="font-heading text-4xl font-medium text-cream md:text-5xl">
                  {e.display ? e.display : <Counter to={e.to ?? 0} suffix={e.suffix} />}
                </p>
                <p className="mt-3 text-sm font-medium text-cream">{e.label}</p>
                <p className="text-xs text-mist">{e.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-mist/55">
          Données de référence aéroportuaires (ADP, Aéroport Nice Côte d&rsquo;Azur). Modèle flexible loyer ou redevance.
        </p>
      </section>

      {/* L'opportunité */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <SectionIntro
          index="01"
          label="L'opportunité"
          title={<>Le revenu non-aéronautique, <span className="accent-italic text-amber-400">votre nouveau levier.</span></>}
          lead="Les plateformes maximisent la valeur par passager via des services à forte marge. WeCap's coche toutes les cases : utile, innovant, rentable au m²."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {BRINGS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.07}>
              <div className="h-full bg-navy-900 p-7">
                <b.icon className="size-5 text-amber-400" strokeWidth={1.5} />
                <h3 className="mt-4 font-heading text-lg text-cream">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{b.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Compagnies */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-10 rounded-[1.5rem] border border-white/10 bg-navy-900 p-8 md:grid-cols-2 md:p-14">
          <div>
            <PlaneTakeoff className="size-7 text-amber-400" strokeWidth={1.5} />
            <h2 className="mt-5 font-heading text-3xl text-cream">Pour les compagnies aériennes</h2>
            <p className="mt-4 text-mist">
              Offrez à vos équipages un repos de qualité, certifié et contractualisable, et
              enrichissez vos programmes de fidélité d&rsquo;une expérience premium au sol.
            </p>
          </div>
          <ul className="flex flex-col justify-center divide-y divide-white/10">
            {[
              { icon: Building2, t: "Repos équipages", d: "Accès dédié au personnel navigant en layover court, à tarif négocié." },
              { icon: TrendingUp, t: "Fidélité enrichie", d: "Intégration aux programmes miles et aux offres business." },
              { icon: Repeat, t: "Demande prévisible", d: "Un volume récurrent qui sécurise l'occupation en heures creuses." },
            ].map((x) => (
              <li key={x.t} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                <x.icon className="mt-0.5 size-5 shrink-0 text-amber-400" strokeWidth={1.5} />
                <div>
                  <p className="font-heading text-lg text-cream">{x.t}</p>
                  <p className="text-sm text-mist">{x.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <SectionIntro index="02" label="Comment on s'implante" title={<>Trois étapes, <span className="accent-italic text-amber-400">un risque maîtrisé.</span></>} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 md:grid-cols-3">
          {PROCESS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="h-full bg-navy-900 p-8">
                <p className="font-heading text-4xl text-white/10">{s.n}</p>
                <h3 className="mt-3 font-heading text-xl text-cream">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-5 pb-10">
        <Reveal>
          <div className="shimmer-border relative overflow-hidden rounded-[1.5rem] px-6 py-20 text-center">
            <div className="halo left-1/2 top-0 size-[28rem] -translate-x-1/2 bg-amber-500/12" />
            <h2 className="relative text-3xl font-medium text-cream md:text-5xl">
              Parlons de votre <span className="accent-italic text-amber-400">terminal.</span>
            </h2>
            <p className="relative mx-auto mt-4 max-w-lg text-mist">
              Donnez-nous votre trafic et votre calendrier — réponse sous 48 h ouvrées.
            </p>
            <button onClick={() => open("Partenariat WeCap's — aéroport / compagnie")} className="btn-gold relative mt-9 inline-flex items-center gap-2 rounded-full px-8 py-4 font-medium transition-transform hover:scale-[1.02]">
              <Handshake className="size-5" /> Devenir partenaire
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
