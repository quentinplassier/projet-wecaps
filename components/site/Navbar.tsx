"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, LogIn, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/site";
import { Logo } from "@/components/site/Logo";
import { Magnetic } from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-all duration-300",
          scrolled
            ? "my-2 rounded-2xl border border-white/10 bg-navy-900/85 py-2.5 backdrop-blur-md md:mx-4"
            : "py-4"
        )}
      >
        <Magnetic strength={0.25}>
          <Link href="/" aria-label="Accueil WeCap's" className="shrink-0">
            <Logo />
          </Link>
        </Magnetic>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-2 text-sm text-mist transition-colors hover:bg-white/5 hover:text-cream"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Magnetic>
            <Link
              href="/reservation"
              className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-transform hover:scale-[1.03]"
            >
              <CalendarCheck className="size-4" />
              Réserver
            </Link>
          </Magnetic>
          <Link
            href="/connexion"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-medium text-cream transition-colors hover:border-amber-500/50 hover:text-amber-300"
          >
            <LogIn className="size-4" />
            Connexion
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          className="glass flex size-10 items-center justify-center rounded-xl text-cream md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-3 mt-1 flex flex-col gap-1 rounded-2xl border border-white/10 bg-navy-900/95 p-3 md:hidden"
          >
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-mist hover:bg-white/5 hover:text-cream"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-1 grid grid-cols-2 gap-2">
              <Link
                href="/connexion"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium"
              >
                <LogIn className="size-4" /> Connexion
              </Link>
              <Link
                href="/reservation"
                onClick={() => setOpen(false)}
                className="btn-gold flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium"
              >
                <CalendarCheck className="size-4" /> Réserver
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
