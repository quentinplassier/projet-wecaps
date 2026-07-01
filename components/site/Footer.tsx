"use client";

import Link from "next/link";
import { Logo } from "@/components/site/Logo";
import { NAV_LINKS, SITE, AIRPORTS } from "@/lib/site";
import { usePartnerForm } from "@/components/partner-form";

export function Footer() {
  const { open } = usePartnerForm();
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-navy-950">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-mist">
            {SITE.tagline} Des capsules de repos premium au cœur des aéroports.
          </p>
          <p className="text-xs text-mist/60">
            {SITE.taglineEn}
          </p>
        </div>

        <nav className="flex flex-col gap-3 text-sm">
          <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-cream">
            Navigation
          </h3>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-mist transition-colors hover:text-amber-400">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3 text-sm">
          <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-cream">
            Aéroports
          </h3>
          {AIRPORTS.map((a) => (
            <span key={a.code} className="text-mist">
              {a.name}
              {a.status === "soon" && (
                <span className="ml-1.5 text-[10px] uppercase text-amber-400">bientôt</span>
              )}
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-cream">
            Contact
          </h3>
          <a href={`mailto:${SITE.email}`} className="text-mist transition-colors hover:text-amber-400">
            {SITE.email}
          </a>
          <button
            onClick={() => open()}
            className="w-fit rounded-full border border-white/15 px-4 py-2 text-left text-cream transition-colors hover:border-amber-500/60 hover:text-amber-400"
          >
            Devenir partenaire
          </button>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-mist/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.legalName} — Tous droits réservés.</p>
          <p>Mentions légales · Confidentialité · CGV — projet de démonstration.</p>
        </div>
      </div>
    </footer>
  );
}
