"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  CreditCard,
  Loader2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AIRPORTS, PRICING, CAPSULE_TYPES } from "@/lib/site";
import { cn } from "@/lib/utils";

const STEPS = ["Aéroport", "Créneau", "Capsule", "Paiement"] as const;
const TIME_SLOTS = ["06:00", "08:30", "11:00", "13:30", "16:00", "18:30", "21:00", "23:30"];

function fmtDuration(min: number) {
  if (min < 60) return `${min} min`;
  const h = min / 60;
  return Number.isInteger(h) ? `${h} h` : `${Math.floor(h)} h ${min % 60}`;
}

export function BookingFlow({ initialTier }: { initialTier?: string }) {
  const [step, setStep] = useState(0);
  const [airport, setAirport] = useState<string | null>(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState<string | null>(null);
  const [tierId, setTierId] = useState<string | null>(
    PRICING.some((t) => t.id === initialTier) ? (initialTier as string) : null
  );
  const [capsule, setCapsule] = useState<string>("solo");
  const [paying, setPaying] = useState(false);
  const [done, setDone] = useState(false);

  const tier = useMemo(() => PRICING.find((t) => t.id === tierId), [tierId]);
  const airportObj = useMemo(() => AIRPORTS.find((a) => a.code === airport), [airport]);
  const capsuleObj = useMemo(() => CAPSULE_TYPES.find((c) => c.id === capsule), [capsule]);
  const accessCode = useMemo(() => String(Math.floor(1000 + Math.random() * 9000)), []);

  const canNext =
    (step === 0 && !!airport) ||
    (step === 1 && !!date && !!time && !!tier) ||
    (step === 2 && !!capsule) ||
    step === 3;

  const pay = (e: React.FormEvent) => {
    e.preventDefault();
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      setDone(true);
    }, 1400);
  };

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto max-w-xl rounded-3xl border border-amber-500/30 bg-white/[0.03] p-8 text-center md:p-10"
      >
        <span className="btn-gold mx-auto flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-navy-950">
          <Check className="size-8" />
        </span>
        <h2 className="mt-6 font-heading text-3xl font-bold">Réservation confirmée</h2>
        <p className="mt-2 text-mist">
          Votre capsule {capsuleObj?.name} vous attend à {airportObj?.name}.
        </p>
        <div className="mt-6 rounded-2xl border border-white/10 bg-navy-950/60 p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-mist">Code d&rsquo;accès capsule</p>
          <p className="mt-2 font-heading text-5xl font-bold tracking-[0.3em] text-gradient">{accessCode}</p>
          <p className="mt-3 text-sm text-mist">
            {date} · {time} · {tier && fmtDuration(tier.minutes)} · {tier?.price} €
          </p>
        </div>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/espace-client" className="btn-gold rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-6 py-3 font-semibold text-navy-950">
            Voir dans mon espace
          </Link>
          <Link href="/" className="rounded-full border border-white/15 px-6 py-3 font-medium text-cream hover:border-amber-500/50">
            Retour à l&rsquo;accueil
          </Link>
        </div>
        <p className="mt-5 text-xs text-mist/60">Démonstration — aucun paiement réel n&rsquo;a été effectué.</p>
      </motion.div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
      {/* ---------------- Colonne principale ---------------- */}
      <div>
        {/* Stepper */}
        <div className="mb-8 flex items-center gap-2">
          {STEPS.map((label, i) => (
            <div key={label} className="flex flex-1 items-center gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "grid size-8 place-items-center rounded-full text-xs font-bold transition-colors",
                    i < step
                      ? "bg-amber-500 text-navy-950"
                      : i === step
                        ? "bg-amber-500/20 text-amber-400 ring-2 ring-amber-500/40"
                        : "bg-white/5 text-mist"
                  )}
                >
                  {i < step ? <Check className="size-4" /> : i + 1}
                </span>
                <span className={cn("hidden text-sm sm:block", i === step ? "text-cream" : "text-mist")}>{label}</span>
              </div>
              {i < STEPS.length - 1 && <span className="h-px flex-1 bg-white/10" />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
          >
            {/* STEP 0 — Aéroport */}
            {step === 0 && (
              <div className="grid gap-3 sm:grid-cols-2">
                {AIRPORTS.map((a) => {
                  const disabled = a.status !== "open";
                  return (
                    <button
                      key={a.code}
                      disabled={disabled}
                      onClick={() => setAirport(a.code)}
                      className={cn(
                        "rounded-2xl border p-5 text-left transition-all",
                        disabled && "cursor-not-allowed opacity-40",
                        airport === a.code
                          ? "border-amber-500/60 bg-amber-500/[0.06]"
                          : "border-white/10 bg-white/[0.03] hover:border-white/25"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-heading text-sm font-bold text-amber-400">{a.code}</span>
                        {disabled && <span className="text-[10px] uppercase text-mist">Bientôt</span>}
                      </div>
                      <p className="mt-2 font-medium">{a.name}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-mist">
                        <MapPin className="size-3.5" /> {a.terminal}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {/* STEP 1 — Créneau + durée */}
            {step === 1 && (
              <div className="flex flex-col gap-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-mist">Date</span>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-cream outline-none [color-scheme:dark] focus:border-amber-500/60"
                    />
                  </label>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-mist">Heure d&rsquo;arrivée</span>
                    <div className="flex flex-wrap gap-2">
                      {TIME_SLOTS.map((t) => (
                        <button
                          key={t}
                          onClick={() => setTime(t)}
                          className={cn(
                            "rounded-lg border px-3 py-2 text-sm transition-colors",
                            time === t ? "border-amber-500/60 bg-amber-500/10 text-amber-400" : "border-white/10 text-mist hover:text-cream"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-mist">Durée</p>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {PRICING.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setTierId(t.id)}
                        className={cn(
                          "rounded-2xl border p-4 text-left transition-all",
                          tierId === t.id ? "border-amber-500/60 bg-amber-500/[0.06]" : "border-white/10 bg-white/[0.03] hover:border-white/25"
                        )}
                      >
                        <p className="font-heading font-semibold">{t.name}</p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-mist">
                          <Clock className="size-3" /> {fmtDuration(t.minutes)}
                        </p>
                        <p className="mt-2 font-heading text-xl font-bold text-cream">{t.price} €</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2 — Capsule */}
            {step === 2 && (
              <div className="grid gap-3 sm:grid-cols-2">
                {CAPSULE_TYPES.map((c) => {
                  const soon = "comingSoon" in c && c.comingSoon;
                  const selected = capsule === c.id && !soon;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      disabled={soon}
                      aria-disabled={soon}
                      onClick={() => {
                        if (!soon) setCapsule(c.id);
                      }}
                      className={cn(
                        "flex flex-col rounded-2xl border p-5 text-left transition-all",
                        soon
                          ? "cursor-not-allowed border-white/10 bg-white/[0.02] opacity-60"
                          : selected
                            ? "border-amber-500/60 bg-amber-500/[0.06]"
                            : "border-white/10 bg-white/[0.03] hover:border-white/25"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-heading text-lg font-semibold">{c.name}</p>
                        {soon ? (
                          <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-400">
                            Arrive bientôt
                          </span>
                        ) : (
                          <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-mist">{c.surface}</span>
                        )}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-mist">{c.desc}</p>
                      {soon && (
                        <p className="mt-3 text-xs text-mist/70">
                          Bientôt disponible — réservez la capsule Solo en attendant.
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* STEP 3 — Paiement */}
            {step === 3 && (
              <form onSubmit={pay} className="flex flex-col gap-4">
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-mist">
                  <ShieldCheck className="size-4 text-amber-400" />
                  Paiement sécurisé — démonstration, aucune carte n&rsquo;est débitée.
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-mist">Titulaire</span>
                  <input required defaultValue="Melec Andrieu" className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-cream outline-none focus:border-amber-500/60" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-mist">Numéro de carte</span>
                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 focus-within:border-amber-500/60">
                    <CreditCard className="size-4 text-mist" />
                    <input required defaultValue="4242 4242 4242 4242" inputMode="numeric" className="w-full bg-transparent py-3 text-sm text-cream outline-none" />
                  </div>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-mist">Expiration</span>
                    <input required defaultValue="08/29" className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-cream outline-none focus:border-amber-500/60" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-mist">CVC</span>
                    <input required defaultValue="123" className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-cream outline-none focus:border-amber-500/60" />
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={paying}
                  className="btn-gold mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-7 py-3.5 font-semibold text-navy-950 transition-transform hover:scale-[1.01] disabled:opacity-70"
                >
                  {paying ? (
                    <><Loader2 className="size-5 animate-spin" /> Paiement…</>
                  ) : (
                    <>Payer {tier?.price} € <ArrowRight className="size-4" /></>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        {step < 3 && (
          <div className="mt-8 flex items-center justify-between">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm text-mist transition-colors hover:text-cream disabled:opacity-30"
            >
              <ArrowLeft className="size-4" /> Retour
            </button>
            <button
              onClick={() => canNext && setStep((s) => s + 1)}
              disabled={!canNext}
              className="btn-gold inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-7 py-3 font-semibold text-navy-950 transition-transform hover:scale-[1.02] disabled:opacity-40"
            >
              Continuer <ArrowRight className="size-4" />
            </button>
          </div>
        )}
        {step === 3 && (
          <button
            onClick={() => setStep(2)}
            className="mt-6 inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-cream"
          >
            <ArrowLeft className="size-4" /> Modifier ma réservation
          </button>
        )}
      </div>

      {/* ---------------- Récapitulatif ---------------- */}
      <aside className="h-fit lg:sticky lg:top-28">
        <div className="shimmer-border rounded-3xl p-6">
          <p className="flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-[0.18em] text-amber-400">
            <Sparkles className="size-4" /> Votre capsule
          </p>
          <dl className="mt-5 space-y-3 text-sm">
            <Row label="Aéroport" value={airportObj ? `${airportObj.code} · ${airportObj.name}` : "—"} />
            <Row label="Date & heure" value={date && time ? `${date} · ${time}` : "—"} />
            <Row label="Durée" value={tier ? fmtDuration(tier.minutes) : "—"} />
            <Row label="Capsule" value={capsuleObj ? `${capsuleObj.name} (${capsuleObj.surface})` : "—"} />
          </dl>
          <div className="mt-5 flex items-baseline justify-between border-t border-white/10 pt-5">
            <span className="text-mist">Total</span>
            <span className="font-heading text-3xl font-bold text-gradient">{tier ? `${tier.price} €` : "—"}</span>
          </div>
          <p className="mt-4 flex items-center gap-2 text-xs text-mist/70">
            <ShieldCheck className="size-3.5 text-amber-400" /> Annulation gratuite jusqu&rsquo;à 1 h avant.
          </p>
        </div>
      </aside>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-mist">{label}</dt>
      <dd className="text-right font-medium text-cream">{value}</dd>
    </div>
  );
}
