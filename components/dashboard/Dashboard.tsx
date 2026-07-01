"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { motion } from "framer-motion";
import {
  BedDouble,
  CalendarClock,
  Clock,
  CreditCard,
  Leaf,
  MoonStar,
  Plus,
  Star,
  Timer,
  Trash2,
  Wallet,
  X,
} from "lucide-react";
import {
  CLIENT,
  HISTORY,
  NAPS,
  PAYMENTS,
  UPCOMING,
  capsuleSplit,
  computeStats,
  monthlySeries,
  type Reservation,
} from "@/lib/mock/data";
import { AIRPORTS } from "@/lib/site";
import { Counter, Reveal } from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

const TABS = ["Tableau de bord", "Mes siestes", "Paiements"] as const;
const SLICE_COLORS = ["#eaa84e", "#8fb3e0", "#5f86bf", "#f6c177"];

const dateFmt = new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "short", year: "numeric" });
const dtFmt = new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });

function fmtMin(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return h ? `${h} h${m ? ` ${m}` : ""}` : `${m} min`;
}
function airportName(code: string) {
  return AIRPORTS.find((a) => a.code === code)?.name ?? code;
}

export function Dashboard() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Tableau de bord");
  const [upcoming, setUpcoming] = useState<Reservation[]>(UPCOMING);

  const stats = useMemo(() => computeStats(), []);
  const series = useMemo(() => monthlySeries(), []);
  const split = useMemo(() => capsuleSplit(), []);

  // Les graphes recharts (ResponsiveContainer) ne peuvent pas se mesurer au
  // prérendu statique → on les monte côté client uniquement. La hauteur fixe
  // du conteneur évite tout saut de mise en page.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const cancel = (id: string) => setUpcoming((u) => u.filter((r) => r.id !== id));

  return (
    <div>
      {/* En-tête */}
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 font-heading text-lg font-bold text-navy-950">
            {CLIENT.initials}
          </span>
          <div>
            <h1 className="font-heading text-2xl font-bold">Bonjour, {CLIENT.firstName}</h1>
            <p className="text-sm text-mist">
              Membre <span className="text-amber-400">{CLIENT.tier}</span> · depuis {CLIENT.memberSince}
            </p>
          </div>
        </div>
        <Link
          href="/reservation"
          className="btn-gold inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-5 py-2.5 text-sm font-semibold text-navy-950 transition-transform hover:scale-[1.03]"
        >
          <Plus className="size-4" /> Nouvelle réservation
        </Link>
      </header>

      {/* Onglets */}
      <div className="mb-8 inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
              tab === t ? "text-navy-950" : "text-mist hover:text-cream"
            )}
          >
            {tab === t && (
              <motion.span
                layoutId="tabPill"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 to-amber-600"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{t}</span>
          </button>
        ))}
      </div>

      {/* ============== TABLEAU DE BORD ============== */}
      {tab === "Tableau de bord" && (
        <div className="flex flex-col gap-6">
          {/* KPIs */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Kpi icon={MoonStar} label="Repos cumulé" value={<><Counter to={stats.restHours} decimals={1} /> h</>} sub="temps gagné en repos" highlight />
            <Kpi icon={BedDouble} label="Siestes effectuées" value={<Counter to={stats.count} />} sub="sur 6 derniers mois" />
            <Kpi icon={Clock} label="Durée moyenne" value={fmtMin(stats.avg)} sub="par session" />
            <Kpi icon={Wallet} label="Économie estimée" value={<><Counter to={stats.saved} /> €</>} sub="vs nuits d'hôtel transit" />
          </div>

          {/* Charts */}
          <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <Reveal className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-heading text-lg font-semibold">Évolution de votre repos</h2>
                <span className="flex items-center gap-1.5 text-xs text-mist"><Timer className="size-3.5 text-amber-400" /> minutes / mois</span>
              </div>
              <div className="h-64 w-full">
                {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={series} margin={{ top: 6, right: 6, bottom: 0, left: -18 }}>
                    <defs>
                      <linearGradient id="restGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#eaa84e" stopOpacity={0.55} />
                        <stop offset="100%" stopColor="#eaa84e" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" stroke="#9fb0c9" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#9fb0c9" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{ background: "#0f1d33", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "#f5f7fb" }}
                      labelStyle={{ color: "#9fb0c9" }}
                      formatter={(v) => [`${v} min`, "Repos"]}
                      cursor={{ stroke: "#eaa84e", strokeOpacity: 0.3 }}
                    />
                    <Area type="monotone" dataKey="minutes" stroke="#eaa84e" strokeWidth={2.5} fill="url(#restGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="mb-2 font-heading text-lg font-semibold">Par capsule</h2>
              <div className="h-56 w-full">
                {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={split} dataKey="value" nameKey="capsule" innerRadius={48} outerRadius={78} paddingAngle={3} stroke="none">
                      {split.map((_, i) => (
                        <Cell key={i} fill={SLICE_COLORS[i % SLICE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ background: "#0f1d33", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "#f5f7fb" }}
                      formatter={(v, n) => [`${v} siestes`, String(n)]}
                    />
                  </PieChart>
                </ResponsiveContainer>
                )}
              </div>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                {split.map((s, i) => (
                  <span key={s.capsule} className="flex items-center gap-1.5 text-xs text-mist">
                    <span className="size-2 rounded-full" style={{ background: SLICE_COLORS[i % SLICE_COLORS.length] }} />
                    {s.capsule}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Bannière "temps gagné" + éco */}
          <Reveal className="shimmer-border flex flex-col items-center justify-between gap-4 rounded-3xl p-6 sm:flex-row">
            <div className="flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-moon-500/15 text-moon-300"><Leaf className="size-6" /></span>
              <div>
                <p className="font-heading text-lg font-semibold">~{stats.co2} kg de CO₂ évités</p>
                <p className="text-sm text-mist">en restant à l&rsquo;aéroport plutôt que de rejoindre un hôtel.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-mist">
              <Star className="size-4 text-amber-400" /> Qualité de sommeil moyenne : <span className="font-semibold text-cream">{stats.avgQuality}/5</span>
            </div>
          </Reveal>

          {/* Réservations à venir */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="mb-4 flex items-center gap-2 font-heading text-lg font-semibold">
              <CalendarClock className="size-5 text-amber-400" /> Réservations à venir
            </h2>
            {upcoming.length === 0 ? (
              <p className="py-6 text-center text-sm text-mist">
                Aucune réservation à venir.{" "}
                <Link href="/reservation" className="text-amber-400 hover:underline">En réserver une</Link>.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {upcoming.map((r) => (
                  <div key={r.id} className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-navy-950/40 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <span className="grid size-11 place-items-center rounded-xl bg-navy-800 font-heading text-xs font-bold text-amber-400">{r.airport}</span>
                      <div>
                        <p className="font-medium">{airportName(r.airport)} · {r.capsule}</p>
                        <p className="text-sm text-mist">{dtFmt.format(new Date(r.start))} · {fmtMin(r.minutes)} · {r.price} €</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-navy-800 px-3 py-1 text-xs text-mist">Code <span className="font-semibold text-cream">{r.code}</span></span>
                      <Link href="/reservation" className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-cream transition-colors hover:border-amber-500/50">Modifier</Link>
                      <button onClick={() => cancel(r.id)} className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs text-mist transition-colors hover:border-red-400/50 hover:text-red-400">
                        <X className="size-3.5" /> Annuler
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============== MES SIESTES ============== */}
      {tab === "Mes siestes" && (
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-mist">
              <tr>
                <th className="px-5 py-4 font-semibold">Date</th>
                <th className="px-5 py-4 font-semibold">Aéroport</th>
                <th className="hidden px-5 py-4 font-semibold sm:table-cell">Capsule</th>
                <th className="px-5 py-4 font-semibold">Durée</th>
                <th className="px-5 py-4 font-semibold">Qualité</th>
              </tr>
            </thead>
            <tbody>
              {NAPS.map((n) => (
                <tr key={n.id} className="border-b border-white/5 transition-colors last:border-0 hover:bg-white/[0.03]">
                  <td className="px-5 py-4 text-cream">{dateFmt.format(new Date(n.date))}</td>
                  <td className="px-5 py-4 text-mist">{airportName(n.airport)}</td>
                  <td className="hidden px-5 py-4 text-mist sm:table-cell">{n.capsule}</td>
                  <td className="px-5 py-4 font-medium text-cream">{fmtMin(n.minutes)}</td>
                  <td className="px-5 py-4">
                    <span className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={cn("size-3.5", i < n.quality ? "fill-amber-400 text-amber-400" : "text-white/15")} />
                      ))}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="px-5 py-4 text-xs text-mist/60">{HISTORY.length} réservations passées · suivi mis à jour après chaque session.</p>
        </div>
      )}

      {/* ============== PAIEMENTS ============== */}
      {tab === "Paiements" && (
        <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
          <div className="h-fit rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="mb-4 flex items-center gap-2 font-heading text-lg font-semibold"><CreditCard className="size-5 text-amber-400" /> Moyen de paiement</h2>
            <div className="rounded-2xl bg-gradient-to-br from-navy-700 to-navy-900 p-5">
              <p className="text-xs uppercase tracking-widest text-mist">Carte par défaut</p>
              <p className="mt-6 font-heading text-lg tracking-[0.2em] text-cream">•••• •••• •••• 4242</p>
              <div className="mt-4 flex items-center justify-between text-sm text-mist">
                <span>Melec Andrieu</span>
                <span>08/29</span>
              </div>
            </div>
            <Link href="/reservation" className="mt-4 block w-full rounded-full border border-white/15 px-4 py-2.5 text-center text-sm font-medium text-cream transition-colors hover:border-amber-500/50">
              Payer une nouvelle réservation
            </Link>
            <p className="mt-3 text-center text-xs text-mist/60">Total dépensé : <span className="font-semibold text-cream">{stats.spent} €</span></p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
            <div className="border-b border-white/10 px-5 py-4">
              <h2 className="font-heading text-lg font-semibold">Historique de paiement</h2>
            </div>
            <ul>
              {PAYMENTS.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-4 border-b border-white/5 px-5 py-4 last:border-0">
                  <div>
                    <p className="font-medium text-cream">{p.label}</p>
                    <p className="text-xs text-mist">{dateFmt.format(new Date(p.date))} · {p.method}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-heading font-semibold text-cream">{p.amount} €</p>
                    <span className="text-xs text-amber-400">Payé</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function Kpi({
  icon: Icon,
  label,
  value,
  sub,
  highlight,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: React.ReactNode;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div className={cn("rounded-3xl border p-5", highlight ? "border-amber-500/40 bg-amber-500/[0.05]" : "border-white/10 bg-white/[0.03]")}>
      <div className="flex items-center justify-between">
        <span className={cn("grid size-10 place-items-center rounded-xl", highlight ? "bg-amber-500/20 text-amber-400" : "bg-white/5 text-moon-400")}>
          <Icon className="size-5" />
        </span>
      </div>
      <p className="mt-4 font-heading text-3xl font-bold text-cream">{value}</p>
      <p className="mt-1 text-sm font-medium text-cream/90">{label}</p>
      <p className="text-xs text-mist">{sub}</p>
    </div>
  );
}
