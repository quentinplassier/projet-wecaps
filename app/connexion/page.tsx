import type { Metadata } from "next";
import { ConnexionFlow } from "@/components/auth/ConnexionFlow";

export const metadata: Metadata = {
  title: "Connexion",
  description: "Accédez à votre espace client WeCap's ou à la console d'administration.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/connexion" },
};

export default function ConnexionPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 pb-24 pt-32 md:pt-44">
      <div className="halo left-1/2 top-20 size-[26rem] -translate-x-1/2 bg-amber-500/10" />
      <header className="relative mb-12 text-center">
        <div className="mb-6 flex items-center justify-center gap-4">
          <span className="gold-rule h-px w-10" />
          <span className="text-[11px] font-medium uppercase tracking-[0.34em] text-mist">Connexion</span>
          <span className="gold-rule h-px w-10" />
        </div>
        <h1 className="font-heading text-4xl font-medium md:text-5xl">
          Bon retour <span className="accent-italic text-amber-400">parmi nous.</span>
        </h1>
        <p className="mx-auto mt-3 max-w-md text-mist">
          Choisissez votre espace pour continuer.
        </p>
      </header>
      <ConnexionFlow />
    </div>
  );
}
