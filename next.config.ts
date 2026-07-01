import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sortie « standalone » : produit un serveur Node autonome dans
  // .next/standalone (avec uniquement les dépendances nécessaires au runtime).
  // Idéal pour déployer sur une VM / dans un conteneur Docker léger.
  output: "standalone",

  // En dev, autorise l'accès aux ressources `/_next` (HMR, chunks JS, frames)
  // depuis l'IP de la VM Multipass — sinon Next 16 bloque par défaut tout ce
  // qui n'est pas `localhost`, ce qui ne charge le site qu'à moitié.
  allowedDevOrigins: ["192.168.252.2"],
};

export default nextConfig;
