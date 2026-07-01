"use client";

import dynamic from "next/dynamic";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const Canvas3D = dynamic(() => import("@/components/three/CapsuleShowcaseCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center">
      <div className="size-20 animate-pulse rounded-full bg-amber-500/20 blur-2xl" />
    </div>
  ),
});

/** Encadré 360° interactif pour la section « La capsule ». */
export function CapsuleShowcase({ className }: { className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-[1.25rem] border border-white/10", className)}>
      <Canvas3D />
      <span className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-navy-950/60 px-3 py-1 text-[11px] text-mist backdrop-blur-sm">
        <RotateCcw className="size-3" /> Glissez pour explorer · 360°
      </span>
    </div>
  );
}
