import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking/BookingFlow";

export const metadata: Metadata = {
  title: "Réserver une capsule",
  description:
    "Réservez votre capsule de repos WeCap's en ligne : choisissez l'aéroport, le créneau, la durée et la capsule. Paiement sécurisé en quelques secondes.",
  alternates: { canonical: "/reservation" },
};

export default async function ReservationPage({
  searchParams,
}: {
  searchParams: Promise<{ tier?: string }>;
}) {
  const { tier } = await searchParams;
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:pt-36">
      <div className="halo left-1/2 top-20 size-[30rem] -translate-x-1/2 bg-amber-500/10" />
      <header className="relative mb-12 text-center">
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
          Réservation
        </span>
        <h1 className="mt-5 font-heading text-4xl font-bold md:text-5xl">
          Réservez votre <span className="text-gradient">capsule</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-mist">
          Quatre étapes, moins d&rsquo;une minute. Votre code d&rsquo;accès vous est
          remis immédiatement.
        </p>
      </header>
      <BookingFlow initialTier={tier} />
    </div>
  );
}
