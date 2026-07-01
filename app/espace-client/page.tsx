import type { Metadata } from "next";
import { Dashboard } from "@/components/dashboard/Dashboard";

export const metadata: Metadata = {
  title: "Espace client",
  description:
    "Gérez vos réservations WeCap's, suivez vos siestes et vos indicateurs de repos, et retrouvez vos paiements.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/espace-client" },
};

export default function EspaceClientPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:pt-32">
      <Dashboard />
    </div>
  );
}
