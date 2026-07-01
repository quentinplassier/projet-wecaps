import type { Metadata } from "next";
import { PartnersPage } from "@/components/sections/PartnersPage";

export const metadata: Metadata = {
  title: "Partenaires — Aéroports & compagnies aériennes",
  description:
    "Devenez partenaire WeCap's : un service de repos premium à forte marge, à faible empreinte et 100 % automatisé, qui valorise votre terminal et l'expérience de vos passagers.",
  alternates: { canonical: "/partenaires" },
};

export default function PartenairesPage() {
  return <PartnersPage />;
}
