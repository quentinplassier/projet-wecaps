"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Handshake, Loader2, Send, X } from "lucide-react";
import { SITE } from "@/lib/site";

type PartnerFormCtx = { open: (subject?: string) => void };
const PartnerFormContext = createContext<PartnerFormCtx | null>(null);

export function usePartnerForm() {
  const ctx = useContext(PartnerFormContext);
  if (!ctx)
    throw new Error("usePartnerForm doit être appelé sous <PartnerFormProvider>");
  return ctx;
}

const DEFAULT_SUBJECT = "Partenariat WeCap's — prise de contact";

/**
 * Pour recevoir réellement les demandes : créer un formulaire Formspree et
 * coller l'endpoint ci-dessous. Tant que vide → mode démo (confirme sans envoyer).
 */
const FORMSPREE_ENDPOINT = "";

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-cream placeholder:text-mist/50 outline-none transition-all focus:border-amber-500/70 focus:bg-white/[0.07] focus:shadow-[0_0_0_3px_color-mix(in_oklch,var(--color-amber-500)_22%,transparent)]";

export function PartnerFormProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [subject, setSubject] = useState(DEFAULT_SUBJECT);
  const [status, setStatus] = useState<Status>("idle");
  const firstFieldRef = useRef<HTMLInputElement>(null);

  const open = useCallback((s?: string) => {
    setSubject(s || DEFAULT_SUBJECT);
    setStatus("idle");
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => firstFieldRef.current?.focus(), 120);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = previous;
      clearTimeout(t);
    };
  }, [isOpen, close]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const payload = {
      organisation: String(data.get("organisation") ?? "").trim(),
      nom: String(data.get("nom") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      _subject: subject,
    };
    setStatus("sending");
    if (!FORMSPREE_ENDPOINT) {
      setTimeout(() => setStatus("sent"), 650);
      return;
    }
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <PartnerFormContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="partner-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="partner-form-title"
          >
            <div
              className="absolute inset-0 bg-navy-950/80 backdrop-blur-md"
              onClick={close}
            />
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="shimmer-border relative w-full max-w-lg rounded-3xl"
            >
              <button
                type="button"
                onClick={close}
                aria-label="Fermer le formulaire"
                className="glass absolute right-4 top-4 z-20 flex size-9 items-center justify-center rounded-full text-mist transition-colors hover:text-cream"
              >
                <X className="size-4" />
              </button>
              <div className="relative max-h-[88svh] overflow-y-auto overflow-x-hidden rounded-3xl p-7 md:p-9">
                <div
                  aria-hidden
                  className="halo -right-16 -top-16 size-56 bg-amber-500/20"
                />
                <AnimatePresence mode="wait">
                  {status === "sent" ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="relative flex flex-col items-center gap-4 py-6 text-center"
                    >
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
                        className="btn-gold flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600"
                      >
                        <Check className="size-8 text-navy-950" />
                      </motion.span>
                      <h2 className="font-heading text-2xl font-bold">
                        Demande bien reçue
                      </h2>
                      <p className="max-w-sm text-sm leading-relaxed text-mist">
                        Merci de l&rsquo;intérêt porté à WeCap&rsquo;s. Notre équipe
                        partenariats revient vers vous{" "}
                        <span className="text-amber-400">sous 48 h ouvrées</span>.
                      </p>
                      <button
                        onClick={close}
                        className="btn-gold mt-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-7 py-2.5 text-sm font-semibold text-navy-950 transition-transform hover:scale-[1.03] active:scale-95"
                      >
                        Parfait, merci
                      </button>
                    </motion.div>
                  ) : status === "error" ? (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="relative flex flex-col items-center gap-4 py-6 text-center"
                    >
                      <span className="flex size-16 items-center justify-center rounded-full bg-red-500/20 text-red-400">
                        <X className="size-8" />
                      </span>
                      <h2 className="font-heading text-2xl font-bold">Souci d&rsquo;envoi</h2>
                      <p className="max-w-sm text-sm leading-relaxed text-mist">
                        Réessayez, ou écrivez-nous directement&nbsp;:{" "}
                        <a
                          href={`mailto:${SITE.partnerEmail}`}
                          className="text-amber-400 underline-offset-4 hover:underline"
                        >
                          {SITE.partnerEmail}
                        </a>
                      </p>
                      <button
                        onClick={() => setStatus("idle")}
                        className="glass mt-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors hover:text-amber-400"
                      >
                        Réessayer
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="relative"
                    >
                      <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-400">
                        <Handshake className="size-3.5" />
                        Partenariats
                      </span>
                      <h2
                        id="partner-form-title"
                        className="font-heading mt-4 text-3xl font-bold"
                      >
                        Devenir <span className="text-gradient">partenaire</span>
                      </h2>
                      <p className="mt-2 text-sm text-mist">
                        Aéroport, compagnie aérienne, foncière ou gestionnaire de
                        terminal : parlons trafic, emplacement et calendrier.
                      </p>
                      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="pf-org" className="text-xs font-semibold uppercase tracking-wider text-mist">
                              Organisation
                            </label>
                            <input ref={firstFieldRef} id="pf-org" name="organisation" required placeholder="Aéroports de Paris" className={inputClass} />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="pf-nom" className="text-xs font-semibold uppercase tracking-wider text-mist">
                              Votre nom
                            </label>
                            <input id="pf-nom" name="nom" required autoComplete="name" placeholder="Camille Durand" className={inputClass} />
                          </div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="pf-email" className="text-xs font-semibold uppercase tracking-wider text-mist">
                            E-mail professionnel
                          </label>
                          <input id="pf-email" name="email" type="email" required autoComplete="email" placeholder="camille.durand@aeroport.fr" className={inputClass} />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="pf-message" className="text-xs font-semibold uppercase tracking-wider text-mist">
                            Votre projet
                          </label>
                          <textarea id="pf-message" name="message" required rows={4} placeholder="Terminal envisagé, trafic passagers, surface disponible, calendrier…" className={`${inputClass} resize-none`} />
                        </div>
                        <button
                          type="submit"
                          disabled={status === "sending"}
                          className="btn-gold group mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-7 py-3.5 font-semibold text-navy-950 transition-all hover:scale-[1.01] active:scale-[0.98] disabled:opacity-70"
                        >
                          {status === "sending" ? (
                            <>
                              <Loader2 className="size-4 animate-spin" />
                              Envoi en cours…
                            </>
                          ) : (
                            <>
                              <Send className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              Envoyer ma demande
                            </>
                          )}
                        </button>
                        <p className="text-center text-[11px] leading-relaxed text-mist/70">
                          Vos coordonnées servent uniquement à traiter votre demande — conformité RGPD.
                        </p>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PartnerFormContext.Provider>
  );
}
