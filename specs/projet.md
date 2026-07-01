# specs/projet.md — Site web WeCap's

> Contrat de la boucle Spec → Build → Review. Chaque point Fx est un critère vérifié en Review.

## Objectif
Site premium pour **WeCap's** (capsules de sieste en aéroport). Trois buts :
1. **Notoriété / SEO** — se faire connaître.
2. **Attirer les partenaires** (aéroports, compagnies aériennes) — croissance rapide.
3. **Clients** : réserver en ligne, gérer ses réservations, espace client avec suivi interactif des siestes + indicateurs (« temps gagné en repos »), payer en ligne.

## Périmètre (décidé avec l'utilisateur)
Vitrine premium animée **+** parcours de réservation et espace client cliquables en **DONNÉES SIMULÉES** (pas de vrai backend / paiement / base de données). Capsule **3D en WebGL temps réel** (React Three Fiber).

## Identité — NE PAS INVENTER (issue des documents fournis)
- Nom : **WE CAP'S** / WeCap's. Slogan : **« Turn wait into rest »** / « Transformez l'attente en détente ».
- Navy **#162A4A** = fond sombre uniforme. Off-white **#F7F7F7 / #FFFFFF**.
- Accent chaud (lueur intérieure de capsule, « aube/repos ») + bleu clair-de-lune froid pour le ciel/étoiles.
- Logo : capsule + dormeur + lune/étoiles (fichiers `03_Communication & visuels/Logo - charte graphique/`). Photo capsule réelle fournie.

## Stack
Next.js 16 (App Router, TS) · Tailwind v4 · framer-motion · React Three Fiber + @react-three/drei · shadcn/ui · recharts. Données simulées en TS (`lib/mock/`).

## Exigences fonctionnelles (= critères de Review)

- **F1 — Fond sombre & uniforme premium.** Toutes les pages sur navy #162A4A, typographie premium, respiration, cohérence visuelle « business class ».
- **F2 — Animations au scroll (OBLIGATOIRE).** Reveals au scroll (opacity+translateY, perf-safe), parallaxe légère, compteurs animés sur les stats marché.
- **F3 — Capsule 3D au scroll (OBLIGATOIRE).** Capsule 3D temps réel (R3F) ; le scroll fait **le tour** de la capsule (orbite caméra) ; **du texte défile/apparaît** en sync ; la transition vers la suite = **entrer DANS la capsule via un zoom** (caméra traverse la fenêtre → fondu). Respecte prefers-reduced-motion ; pas de `backdrop-filter` dans le contexte 3D (frames noires).
- **F4 — Sections marketing (notoriété).** Concept, problème (fatigue/escales), capsule & techno (réservation 100% digital, ventilation/purif air, LED réglable, casier sécurisé, bouton d'urgence/OACI), segments (affaires, touristes, familles, équipages), marché (205,8 M passagers, +3,6 %, 22 Md à 2053), aéroports cibles (CDG / Orly / Nice / Lyon), RSE.
- **F5 — Partenaires / B2B (attirer partenaires).** Section dédiée : arguments (revenus non-aéronautiques, différenciation, modèle agile, redevance % CA, demande captive), preuves chiffrées, **formulaire partenaire** (mode démo), CTA « Devenir partenaire ».
- **F6 — Réservation en ligne (simulée).** Parcours : aéroport → date/heure → durée (grille tarifaire) → capsule → récap prix → « paiement » simulé → confirmation. Tarifs des docs : 15–25 € (court) / 30–45 € (moyen) / 45–70 € (long/premium).
- **F7 — Espace client (simulé).** Tableau de bord : réservations à venir/passées + gérer (annuler/modifier simulé) ; **suivi interactif des siestes** (historique sieste par sieste) ; **indicateurs** : temps total de repos, nb de siestes, durée moyenne, « temps gagné en repos », régularité, équivalent CO₂/coût vs hôtel — graphiques recharts ; moyen de **payer en ligne** (simulé) + historique paiements.
- **F8 — SEO.** metadata Next (title/description/OpenGraph/Twitter), JSON-LD (Organization/LocalBusiness + FAQ), sitemap.xml, robots.txt, `lang="fr"`, HTML sémantique, `alt`, favicon depuis le logo.
- **F9 — Illustrations / assets.** Réutiliser logo + photo capsule fournis ; générer via IA des visuels d'ambiance (intérieur capsule, aéroport nuit) si possible ; sinon SVG/CSS + scène 3D.
- **F10 — Responsive & accessibilité.** Mobile→desktop, MotionProvider `reducedMotion="user"`, contrastes AA, navigation clavier, `@media (prefers-reduced-motion)`.

## « Terminé » =
F1–F10 couvertes · `next build` et `next dev` sans erreur · capsule 3D scroll+zoom fonctionnelle · parcours réservation et espace client cliquables (données simulées) · Review point par point validée.
