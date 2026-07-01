import Link from "next/link";
import { Activity, BedDouble, CalendarRange, LogOut, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

const KPIS = [
  { icon: Activity, label: "Taux d'occupation", value: "64 %", sub: "aujourd'hui" },
  { icon: Wallet, label: "CA du jour", value: "420 €", sub: "18 réservations" },
  { icon: BedDouble, label: "Capsules en service", value: "5 / 5", sub: "Nice T2" },
  { icon: CalendarRange, label: "Réservations à venir", value: "7", sub: "prochaines 24 h" },
];

const CAPSULES = [
  { id: "S-01", type: "Solo", status: "Occupée", until: "14:30" },
  { id: "S-02", type: "Solo", status: "Libre", until: "—" },
  { id: "S-03", type: "Solo", status: "Nettoyage", until: "13:55" },
  { id: "P-01", type: "Premium", status: "Occupée", until: "16:00" },
  { id: "P-02", type: "Premium", status: "Libre", until: "—" },
];

const TODAY = [
  { time: "08:30", capsule: "S-01", dur: "1 h", client: "M. Andrieu", status: "Terminée" },
  { time: "10:00", capsule: "P-01", dur: "2 h", client: "L. Févis", status: "Terminée" },
  { time: "13:30", capsule: "S-01", dur: "1 h", client: "K. Sorel", status: "En cours" },
  { time: "14:00", capsule: "P-01", dur: "2 h", client: "A. Mraz", status: "En cours" },
  { time: "16:30", capsule: "S-02", dur: "30 min", client: "T. Bélanger", status: "Confirmée" },
  { time: "18:00", capsule: "P-02", dur: "3 h", client: "R. Vasseur", status: "Confirmée" },
];

function statusColor(s: string) {
  if (s === "Occupée" || s === "En cours") return "bg-amber-500/15 text-amber-400";
  if (s === "Nettoyage") return "bg-moon-500/15 text-moon-300";
  if (s === "Libre") return "bg-white/8 text-mist";
  return "bg-white/8 text-cream/80";
}

export function AdminConsole() {
  return (
    <div>
      <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.3em] text-amber-400">
            <span className="size-1.5 rounded-full bg-amber-400" /> Console admin
          </p>
          <h1 className="mt-2 font-heading text-3xl text-cream">Nice Côte d&rsquo;Azur · Terminal 2</h1>
        </div>
        <Link href="/" className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-mist transition-colors hover:text-cream">
          <LogOut className="size-4" /> Déconnexion
        </Link>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <k.icon className="size-5 text-amber-400" strokeWidth={1.5} />
            <p className="mt-4 font-heading text-3xl text-cream">{k.value}</p>
            <p className="mt-1 text-sm text-cream/90">{k.label}</p>
            <p className="text-xs text-mist">{k.sub}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="mb-4 font-heading text-lg text-cream">État des capsules</h2>
          <ul className="flex flex-col gap-2.5">
            {CAPSULES.map((c) => (
              <li key={c.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-navy-950/40 px-4 py-3">
                <span className="flex items-center gap-3">
                  <span className="font-heading text-sm text-cream">{c.id}</span>
                  <span className="text-xs text-mist">{c.type}</span>
                </span>
                <span className={cn("rounded-full px-3 py-1 text-xs font-medium", statusColor(c.status))}>
                  {c.status}{c.until !== "—" && ` · ${c.until}`}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          <div className="border-b border-white/10 px-6 py-4">
            <h2 className="font-heading text-lg text-cream">Réservations du jour</h2>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wider text-mist">
              <tr>
                <th className="px-6 py-3 font-medium">Heure</th>
                <th className="px-6 py-3 font-medium">Capsule</th>
                <th className="hidden px-6 py-3 font-medium sm:table-cell">Durée</th>
                <th className="px-6 py-3 font-medium">Client</th>
                <th className="px-6 py-3 font-medium">Statut</th>
              </tr>
            </thead>
            <tbody>
              {TODAY.map((r, i) => (
                <tr key={i} className="border-t border-white/5">
                  <td className="px-6 py-3 text-cream">{r.time}</td>
                  <td className="px-6 py-3 text-mist">{r.capsule}</td>
                  <td className="hidden px-6 py-3 text-mist sm:table-cell">{r.dur}</td>
                  <td className="px-6 py-3 text-cream/90">{r.client}</td>
                  <td className="px-6 py-3">
                    <span className={cn("rounded-full px-2.5 py-1 text-xs font-medium", statusColor(r.status))}>{r.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-6 text-xs text-mist/55">Console de démonstration — données simulées.</p>
    </div>
  );
}
