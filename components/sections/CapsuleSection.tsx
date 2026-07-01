import { QrCode, Wind, Lightbulb, Lock, ShieldCheck, Plug } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { SectionIntro } from "@/components/site/SectionIntro";
import { ImageFrame } from "@/components/site/ImageFrame";

const FEATURES = [
  { icon: QrCode, title: "Accès 100 % digital", desc: "Réservation en ligne, ouverture par code ou NFC. Aucune réception, disponible 24 h/24." },
  { icon: Wind, title: "Air pur en continu", desc: "Ventilation et purification silencieuses : air renouvelé, odeurs et bactéries éliminées." },
  { icon: Lightbulb, title: "Lumière circadienne", desc: "Éclairage LED dont l'intensité et la température se règlent selon votre besoin." },
  { icon: Lock, title: "Casier sécurisé", desc: "Un coffre verrouillé pour vos objets de valeur pendant votre repos." },
  { icon: ShieldCheck, title: "Sécurité aux normes", desc: "Bouton d'urgence et déverrouillage intérieur, conformes OACI / STAC." },
  { icon: Plug, title: "Connecté & rechargé", desc: "Wi-Fi haut débit, prises et USB-C, sans rien sacrifier au travail." },
];

export function CapsuleSection() {
  return (
    <section id="capsule" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-28 md:py-40">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            <ImageFrame
              src="/images/capsule-feature.webp"
              alt="Capsule de repos WeCap's individuelle en bois, ouverture ovale à liseré laiton lumineux, lit une place en linge blanc, lampe de chevet et panneau de commande"
              className="aspect-[4/5] w-full"
            />
            <div className="absolute -bottom-6 left-6 rounded-xl border border-white/10 bg-navy-850/90 px-5 py-3 backdrop-blur-sm">
              <p className="font-heading text-2xl font-medium text-cream">4 m²</p>
              <p className="text-xs text-mist">d&rsquo;intimité, optimisés au centimètre</p>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionIntro
            index="02"
            label="La capsule"
            title={
              <>
                Chaque détail pensé{" "}
                <span className="accent-italic text-amber-400">pour le repos.</span>
              </>
            }
            lead="Un socle technologique non négociable — sécurité, hygiène, fluidité — au service d'une expérience premium accessible. Finition bois chaleureuse, modèle M863-B."
          />
          <div className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05}>
                <div className="border-t border-white/10 pt-4">
                  <f.icon className="size-5 text-amber-400" strokeWidth={1.5} />
                  <h3 className="mt-3 font-heading text-lg text-cream">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mist">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
