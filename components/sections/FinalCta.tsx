import Link from "next/link";
import { CalendarCheck, LayoutDashboard } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { ImageFrame } from "@/components/site/ImageFrame";
import { LogoMark } from "@/components/site/Logo";

export function FinalCta() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 pb-10">
      <Reveal>
        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10">
          <ImageFrame
            src="/images/terminal-night.jpg"
            alt=""
            className="absolute inset-0 h-full w-full"
            rounded="rounded-none"
            sizes="100vw"
            scrim={false}
          />
          <div className="absolute inset-0 bg-navy-950/82" />
          <div className="relative flex flex-col items-center px-6 py-20 text-center md:py-28">
            <LogoMark className="h-11 w-auto text-amber-400" />
            <h2 className="mt-7 max-w-2xl text-balance text-4xl font-medium leading-tight text-cream md:text-6xl">
              Votre prochaine escale mérite{" "}
              <span className="accent-italic text-amber-400">une vraie pause.</span>
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-cream/80">
              Réservez votre capsule en quelques secondes, ou retrouvez votre suivi
              de repos dans votre espace client.
            </p>
            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
              <Link href="/reservation" className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-medium transition-transform hover:scale-[1.02]">
                <CalendarCheck className="size-5" /> Réserver une capsule
              </Link>
              <Link href="/espace-client" className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-medium text-cream transition-colors hover:text-amber-300">
                <LayoutDashboard className="size-5" /> Mon espace client
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
