"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionIntro } from "@/components/site/SectionIntro";

const FAQ = [
  { q: "Combien de temps puis-je réserver une capsule ?", a: "De 30 minutes à 5 heures, à l'usage. Le tarif est dégressif au-delà de 3 heures : idéal pour une micro-sieste comme pour une longue correspondance." },
  { q: "Dans quels aéroports êtes-vous présents ?", a: "À Paris-Charles de Gaulle, Paris-Orly et Nice Côte d'Azur, en zone internationale. Lyon-Saint-Exupéry ouvre prochainement." },
  { q: "Comment accède-t-on à la capsule ?", a: "Tout est digital : vous réservez en ligne, puis vous ouvrez la capsule par code ou badge NFC. Aucune réception, service disponible 24 h/24." },
  { q: "Est-ce vraiment hygiénique ?", a: "Oui. Chaque capsule est nettoyée après chaque passage, et l'air est purifié en continu. L'hygiène est au cœur du concept." },
  { q: "Puis-je travailler dans la capsule ?", a: "Absolument : Wi-Fi haut débit, prises et USB-C, et un coin bureau sur les capsules Premium." },
  { q: "Comment gérer ou annuler ma réservation ?", a: "Depuis votre espace client : réservations à venir, historique de siestes, indicateurs de repos et paiements." },
];

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <section className="relative mx-auto max-w-3xl px-5 py-28 md:py-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SectionIntro index="09" label="Questions fréquentes" title={<>Tout ce qu&rsquo;il faut <span className="accent-italic text-amber-400">savoir.</span></>} />
      <div className="mt-12 border-t border-white/10">
        {FAQ.map((f, i) => {
          const isOpen = openIdx === i;
          return (
            <div key={f.q} className="border-b border-white/10">
              <button onClick={() => setOpenIdx(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 py-5 text-left" aria-expanded={isOpen}>
                <span className="font-heading text-lg text-cream">{f.q}</span>
                <Plus className={`size-5 shrink-0 text-amber-400 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} strokeWidth={1.5} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }}>
                    <p className="pb-6 pr-10 text-sm leading-relaxed text-mist">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
