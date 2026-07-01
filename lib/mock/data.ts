/**
 * Données SIMULÉES de l'espace client (aucun backend). Sert le tableau de bord,
 * le suivi des siestes et l'historique de paiement.
 */

export type Nap = {
  id: string;
  date: string; // ISO
  airport: string; // code
  capsule: string;
  minutes: number;
  quality: number; // 1-5
};

export type Reservation = {
  id: string;
  airport: string;
  terminal: string;
  capsule: string;
  start: string; // ISO
  minutes: number;
  price: number;
  status: "confirmed" | "completed" | "cancelled";
  code: string; // code d'accès capsule
};

export type Payment = {
  id: string;
  date: string;
  label: string;
  amount: number;
  method: string;
  status: "paid" | "refunded";
};

export const CLIENT = {
  firstName: "Melec",
  lastName: "Andrieu",
  email: "melec.andrieu@globaltrade.com",
  memberSince: "2026-01",
  tier: "Frequent Rester",
  initials: "MA",
};

export const UPCOMING: Reservation[] = [
  {
    id: "r-2041",
    airport: "NCE",
    terminal: "Terminal 2E · Hall M",
    capsule: "Premium · P-07",
    start: "2026-06-28T14:30:00",
    minutes: 120,
    price: 39,
    status: "confirmed",
    code: "4821",
  },
  {
    id: "r-2052",
    airport: "NCE",
    terminal: "Terminal 2",
    capsule: "Solo · S-03",
    start: "2026-07-11T09:00:00",
    minutes: 60,
    price: 25,
    status: "confirmed",
    code: "7390",
  },
];

export const HISTORY: Reservation[] = [
  { id: "r-1990", airport: "NCE", terminal: "T2E · Hall M", capsule: "Premium · P-02", start: "2026-06-09T16:00:00", minutes: 120, price: 39, status: "completed", code: "—" },
  { id: "r-1975", airport: "NCE", terminal: "Orly 4", capsule: "Solo · S-08", start: "2026-05-27T07:15:00", minutes: 60, price: 25, status: "completed", code: "—" },
  { id: "r-1960", airport: "NCE", terminal: "T2E · Hall M", capsule: "Solo · S-01", start: "2026-05-14T22:40:00", minutes: 300, price: 69, status: "completed", code: "—" },
  { id: "r-1948", airport: "NCE", terminal: "T2E · Hall M", capsule: "Premium · P-05", start: "2026-04-30T13:10:00", minutes: 30, price: 15, status: "completed", code: "—" },
  { id: "r-1931", airport: "NCE", terminal: "T2", capsule: "Solo · S-02", start: "2026-04-18T18:00:00", minutes: 120, price: 39, status: "completed", code: "—" },
];

/** Historique des siestes (suivi interactif). */
export const NAPS: Nap[] = [
  { id: "n-31", date: "2026-06-09", airport: "NCE", capsule: "Premium", minutes: 118, quality: 5 },
  { id: "n-30", date: "2026-05-27", airport: "NCE", capsule: "Solo", minutes: 55, quality: 4 },
  { id: "n-29", date: "2026-05-14", airport: "NCE", capsule: "Solo", minutes: 286, quality: 5 },
  { id: "n-28", date: "2026-04-30", airport: "NCE", capsule: "Premium", minutes: 28, quality: 4 },
  { id: "n-27", date: "2026-04-18", airport: "NCE", capsule: "Solo", minutes: 121, quality: 5 },
  { id: "n-26", date: "2026-03-29", airport: "NCE", capsule: "Premium", minutes: 95, quality: 4 },
  { id: "n-25", date: "2026-03-12", airport: "NCE", capsule: "Solo", minutes: 60, quality: 3 },
  { id: "n-24", date: "2026-02-24", airport: "NCE", capsule: "Premium", minutes: 130, quality: 5 },
  { id: "n-23", date: "2026-02-08", airport: "NCE", capsule: "Solo", minutes: 45, quality: 4 },
  { id: "n-22", date: "2026-01-30", airport: "NCE", capsule: "Solo", minutes: 110, quality: 4 },
  { id: "n-21", date: "2026-01-19", airport: "NCE", capsule: "Premium", minutes: 60, quality: 5 },
  { id: "n-20", date: "2026-01-07", airport: "NCE", capsule: "Solo", minutes: 40, quality: 3 },
];

export const PAYMENTS: Payment[] = [
  { id: "p-501", date: "2026-06-09", label: "Capsule Premium · CDG · 2 h", amount: 39, method: "Visa ••42", status: "paid" },
  { id: "p-498", date: "2026-05-27", label: "Capsule Solo · ORY · 1 h", amount: 25, method: "Apple Pay", status: "paid" },
  { id: "p-489", date: "2026-05-14", label: "Capsule Solo · CDG · 5 h", amount: 69, method: "Visa ••42", status: "paid" },
  { id: "p-477", date: "2026-04-30", label: "Capsule Premium · CDG · 30 min", amount: 15, method: "Visa ••42", status: "paid" },
  { id: "p-465", date: "2026-04-18", label: "Capsule Solo · NCE · 2 h", amount: 39, method: "Mastercard ••08", status: "paid" },
];

/* ----------------------- Indicateurs dérivés ----------------------- */

export function computeStats(naps: Nap[] = NAPS) {
  const totalMinutes = naps.reduce((s, n) => s + n.minutes, 0);
  const count = naps.length;
  const avg = count ? Math.round(totalMinutes / count) : 0;
  const avgQuality = count
    ? Math.round((naps.reduce((s, n) => s + n.quality, 0) / count) * 10) / 10
    : 0;
  // "Temps gagné en repos" : repos cumulé converti en heures.
  const restHours = Math.round((totalMinutes / 60) * 10) / 10;
  // Économie vs une chambre d'hôtel de transit (~110 € la nuit) :
  const hotelEquivalent = count * 110;
  const spent = PAYMENTS.reduce((s, p) => s + (p.status === "paid" ? p.amount : 0), 0);
  const saved = Math.max(0, hotelEquivalent - spent * 4); // approximation valorisée
  // Équivalent CO₂ évité (pas de trajet vers un hôtel hors aéroport) ~6 kg/aller-retour.
  const co2 = Math.round(count * 6);
  return { totalMinutes, count, avg, avgQuality, restHours, saved, co2, spent };
}

/** Série mensuelle (minutes de repos) pour le graphique d'évolution. */
export function monthlySeries(naps: Nap[] = NAPS) {
  const fmt = new Intl.DateTimeFormat("fr-FR", { month: "short" });
  const map = new Map<string, number>();
  for (const n of [...naps].reverse()) {
    const d = new Date(n.date);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    map.set(key, (map.get(key) ?? 0) + n.minutes);
  }
  return [...map.entries()].map(([key, minutes]) => {
    const [y, m] = key.split("-").map(Number);
    return { month: fmt.format(new Date(y, m, 1)), minutes };
  });
}

/** Répartition par type de capsule (camembert). */
export function capsuleSplit(naps: Nap[] = NAPS) {
  const map = new Map<string, number>();
  for (const n of naps) map.set(n.capsule, (map.get(n.capsule) ?? 0) + 1);
  return [...map.entries()].map(([capsule, value]) => ({ capsule, value }));
}
