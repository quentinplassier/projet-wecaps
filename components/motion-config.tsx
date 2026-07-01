"use client";

import { MotionConfig } from "framer-motion";

/**
 * Respecte prefers-reduced-motion : framer-motion désactive les animations de
 * transform/layout pour les personnes sensibles au mouvement, tout en gardant
 * les fondus d'opacité. Doit envelopper {children} dans layout.tsx.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
