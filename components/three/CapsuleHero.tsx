"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight, CalendarCheck, ChevronDown } from "lucide-react";
import { SITE } from "@/lib/site";

// Scrub cinématique image par image (frames Higgsfield). Client-only :
// le canvas précharge ~240 JPEG et lit le scroll en rAF.
const CapsuleFrameCanvas = dynamic(
  () => import("@/components/hero/CapsuleFrameCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 grid place-items-center bg-black">
        <div className="size-24 animate-pulse rounded-full bg-amber-500/20 blur-2xl" />
      </div>
    ),
  }
);

const eyebrow = (
  <div className="mb-7 flex items-center justify-center gap-4">
    <span className="gold-rule h-px w-10" />
    <span className="text-[11px] font-medium uppercase tracking-[0.34em] text-mist">
      Capsules de repos en aéroport
    </span>
    <span className="gold-rule h-px w-10" />
  </div>
);

export function CapsuleHero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Source de vérité unique : progression du scroll calculée en rAF à partir
  // de getBoundingClientRect (aucun écouteur scroll). Le canvas de frames lit
  // exactement la même mesure → texte et image parfaitement synchronisés.
  const scrollYProgress = useMotionValue(0);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const el = sectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const total = el.offsetHeight - window.innerHeight;
        const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
        scrollYProgress.set(p);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [scrollYProgress]);

  // Chorégraphie du texte calée sur le mouvement caméra :
  // 0–.18 vue 3/4 (H1) · .2–.4 tour de la capsule · .42–.61 face avant ·
  // .63–.88 entrée par la fenêtre ("Entrez") · .86–1 intérieur → fondu.
  const intro = useTransform(scrollYProgress, [0, 0.04, 0.13, 0.18], [1, 1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.18], [0, -50]);
  const p2 = useTransform(scrollYProgress, [0.2, 0.27, 0.34, 0.4], [0, 1, 1, 0]);
  const p3 = useTransform(scrollYProgress, [0.42, 0.49, 0.55, 0.61], [0, 1, 1, 0]);
  const enter = useTransform(scrollYProgress, [0.63, 0.7, 0.8, 0.88], [0, 1, 1, 0]);
  const hint = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const veil = useTransform(scrollYProgress, [0.88, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[320vh] bg-black"
      aria-label="Présentation immersive de la capsule WeCap's"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        <CapsuleFrameCanvas progress={scrollYProgress} />

        {/* dégradé bas pour la lisibilité du texte */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.86) 0%, rgba(0,0,0,0.30) 46%, transparent 72%)",
          }}
        />

        {/* 1. Intro + H1 */}
        <motion.div
          style={{ opacity: intro, y: introY }}
          className="absolute inset-0 flex flex-col items-end justify-end px-6 pb-20 text-center md:items-start md:px-16 md:text-left"
        >
          <div className="flex max-w-3xl flex-col items-center md:items-start">
            {eyebrow}
            <h1 className="text-balance text-5xl font-medium leading-[1.02] tracking-[-0.01em] md:text-7xl">
              Transformez l&rsquo;attente
              <br />
              en <span className="accent-italic text-amber-400">détente.</span>
            </h1>
            <p className="mt-7 max-w-xl text-pretty text-base text-mist md:text-lg">
              {SITE.taglineEn} — une capsule insonorisée, à l&rsquo;heure, au cœur du
              terminal. Pour dormir, récupérer ou travailler entre deux vols.
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
              <Link
                href="/reservation"
                className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-medium transition-transform hover:scale-[1.02]"
              >
                <CalendarCheck className="size-5" />
                Réserver une capsule
              </Link>
              <a
                href="#concept"
                className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-medium text-cream transition-colors hover:text-amber-300"
              >
                Découvrir le concept
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* 2. Tour de la capsule */}
        <motion.div
          style={{ opacity: p2 }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.34em] text-amber-400">Votre cocon</p>
            <h2 className="mt-4 text-4xl font-medium leading-[1.05] md:text-6xl">
              Un calme <span className="accent-italic text-amber-400">rien qu&rsquo;à vous.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-cream/80">
              Insonorisée et verrouillable. Le brouhaha du terminal s&rsquo;efface dès
              que la porte se referme.
            </p>
          </div>
        </motion.div>

        {/* 3. Face avant */}
        <motion.div
          style={{ opacity: p3 }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.34em] text-amber-400">Pensée pour le repos</p>
            <h2 className="mt-4 text-4xl font-medium leading-[1.05] md:text-6xl">
              Lumière, air pur, <span className="accent-italic text-amber-400">sécurité.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-cream/80">
              Éclairage LED réglable, purification continue de l&rsquo;air, casier
              sécurisé et bouton d&rsquo;urgence aux normes OACI.
            </p>
          </div>
        </motion.div>

        {/* 4. Entrée dans la capsule */}
        <motion.div
          style={{ opacity: enter }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.34em] text-amber-400">
              Bienvenue à bord
            </p>
            <h2 className="text-5xl font-medium md:text-7xl">
              <span className="accent-italic text-amber-300">Entrez.</span>
            </h2>
            <p className="mt-4 text-cream/80">Le repos commence ici.</p>
          </div>
        </motion.div>

        {/* indice de scroll */}
        <motion.div
          style={{ opacity: hint }}
          className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-mist"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Faites défiler</span>
          <ChevronDown className="size-5 animate-bounce" />
        </motion.div>

        {/* voile final → fondu vers la suite du site */}
        <motion.div
          aria-hidden
          style={{ opacity: veil }}
          className="pointer-events-none absolute inset-0 bg-navy-900"
        />
      </div>
    </section>
  );
}
