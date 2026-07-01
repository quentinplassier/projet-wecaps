"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, LayoutDashboard, Loader2, Lock, ShieldHalf, User } from "lucide-react";
import { cn } from "@/lib/utils";

type Mode = "choose" | "client" | "admin";

export function ConnexionFlow() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("choose");
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent, dest: string) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push(dest), 800);
  };

  const inputCls =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-cream outline-none transition-colors focus:border-amber-500/60";

  return (
    <div className="mx-auto max-w-md">
      <AnimatePresence mode="wait">
        {mode === "choose" && (
          <motion.div
            key="choose"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="flex flex-col gap-4"
          >
            <button
              onClick={() => setMode("client")}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-white/[0.03] p-6 text-left transition-colors hover:border-amber-500/50"
            >
              <span className="flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-xl bg-amber-500/15 text-amber-400">
                  <LayoutDashboard className="size-6" strokeWidth={1.5} />
                </span>
                <span>
                  <span className="block font-heading text-xl text-cream">Espace client</span>
                  <span className="text-sm text-mist">Réservations, suivi de repos, paiements</span>
                </span>
              </span>
              <ArrowRight className="size-5 text-mist transition-transform group-hover:translate-x-1 group-hover:text-amber-400" />
            </button>

            <button
              onClick={() => setMode("admin")}
              className="mx-auto mt-1 inline-flex items-center gap-1.5 text-xs text-mist/70 underline-offset-4 transition-colors hover:text-amber-400 hover:underline"
            >
              <ShieldHalf className="size-3.5" /> Accès admin
            </button>
          </motion.div>
        )}

        {(mode === "client" || mode === "admin") && (
          <motion.form
            key={mode}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            onSubmit={(e) => submit(e, mode === "client" ? "/espace-client" : "/admin")}
            className="flex flex-col gap-4 rounded-2xl border border-white/12 bg-white/[0.03] p-7"
          >
            <div className="mb-1 flex items-center gap-3">
              <span className={cn("grid size-10 place-items-center rounded-xl", mode === "admin" ? "bg-moon-500/15 text-moon-300" : "bg-amber-500/15 text-amber-400")}>
                {mode === "admin" ? <ShieldHalf className="size-5" /> : <LayoutDashboard className="size-5" />}
              </span>
              <h2 className="font-heading text-2xl text-cream">
                {mode === "admin" ? "Console admin" : "Espace client"}
              </h2>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-mist">
                <User className="size-3.5" /> Identifiant
              </span>
              <input
                type="email"
                defaultValue={mode === "admin" ? "admin@wecaps.fr" : "melec.andrieu@globaltrade.com"}
                className={inputCls}
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-mist">
                <Lock className="size-3.5" /> Mot de passe
              </span>
              <input type="password" defaultValue="wecaps2026" className={inputCls} />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="btn-gold mt-2 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-medium transition-transform hover:scale-[1.01] disabled:opacity-70"
            >
              {loading ? <><Loader2 className="size-4 animate-spin" /> Connexion…</> : <>Se connecter <ArrowRight className="size-4" /></>}
            </button>
            <button
              type="button"
              onClick={() => setMode("choose")}
              className="inline-flex items-center justify-center gap-1.5 text-xs text-mist transition-colors hover:text-cream"
            >
              <ArrowLeft className="size-3.5" /> Retour
            </button>
            <p className="text-center text-[11px] text-mist/60">
              Identifiants pré-remplis — maquette de démonstration.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
