/** Constantes de marque et de site — source unique de vérité. */

export const SITE = {
  name: "WeCap's",
  legalName: "WeCap's SAS",
  tagline: "Transformez l'attente en détente.",
  taglineEn: "Turn wait into rest.",
  description:
    "WeCap's installe des capsules de repos premium au cœur des aéroports. Réservez une capsule insonorisée pour vous reposer, dormir ou travailler entre deux vols — à l'heure, sans contrainte.",
  url: "https://www.wecaps.fr",
  email: "contact@wecaps.fr",
  partnerEmail: "partenaires@wecaps.fr",
  city: "Paris",
  country: "France",
} as const;

export const NAV_LINKS = [
  { href: "/#concept", label: "Le concept" },
  { href: "/#capsule", label: "La capsule" },
  { href: "/#aeroports", label: "Aéroports" },
  { href: "/#tarifs", label: "Tarifs" },
  { href: "/partenaires", label: "Partenaires" },
] as const;

/** Aéroports : aujourd'hui Nice (en service), demain les grands hubs (feuille de route). */
export const AIRPORTS = [
  {
    code: "NCE",
    name: "Nice Côte d'Azur",
    terminal: "Terminal 2 · Zone internationale",
    note: "Notre première implantation — en service",
    available: 5,
    status: "open" as const,
  },
  {
    code: "CDG",
    name: "Paris-Charles de Gaulle",
    terminal: "Terminal 2E · Hall M",
    note: "Hub visé n°1 — escales 2 à 3 h",
    available: 0,
    status: "soon" as const,
  },
  {
    code: "ORY",
    name: "Paris-Orly",
    terminal: "Orly 4 · Zone internationale",
    note: "Sur notre feuille de route",
    available: 0,
    status: "soon" as const,
  },
  {
    code: "LYS",
    name: "Lyon-Saint-Exupéry",
    terminal: "Terminal 1",
    note: "Sur notre feuille de route",
    available: 0,
    status: "soon" as const,
  },
] as const;

/**
 * Grille tarifaire RÉELLE : 20 € la 1re heure,
 * puis 15 € par heure supplémentaire.
 */
export const PRICING = [
  {
    id: "heure",
    name: "Une heure",
    minutes: 60,
    price: 20,
    blurb: "Une vraie coupure entre deux vols.",
    perks: ["Lit une place insonorisée", "Éclairage LED réglable", "Casier sécurisé · Wi-Fi"],
    popular: true,
  },
  {
    id: "deux",
    name: "Deux heures",
    minutes: 120,
    price: 35,
    blurb: "Récupération profonde, jet-lag effacé.",
    perks: ["Tout Une heure", "Prises & USB-C", "Purification de l'air"],
  },
  {
    id: "trois",
    name: "Trois heures",
    minutes: 180,
    price: 50,
    blurb: "Longue correspondance ? Le grand repos, dans le plus grand calme.",
    perks: ["Tout Deux heures", "Lumière circadienne", "Nécessaire de confort"],
  },
] as const;

/** Tarif horaire affiché. */
export const PRICE_RULE = "20 € la 1re heure · 15 €/h ensuite";

/** Types de capsules — toutes individuelles (une personne par capsule). */
export const CAPSULE_TYPES = [
  {
    id: "solo",
    name: "Solo",
    surface: "2 m²",
    desc: "Capsule individuelle insonorisée, lit une place, idéale sieste & travail.",
  },
  {
    id: "premium",
    name: "Premium",
    surface: "4 m²",
    desc: "Plus d'espace, coin bureau et lumière circadienne — toujours pour une personne.",
    comingSoon: true,
  },
] as const;

export type Airport = (typeof AIRPORTS)[number];
export type PricingTier = (typeof PRICING)[number];
export type CapsuleType = (typeof CAPSULE_TYPES)[number];
