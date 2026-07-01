"use client";

/* ------------------------------------------------------------------ */
/*  CapsuleFrameCanvas — scrub cinématique image par image.            */
/*  Séquence générée dans Higgsfield AI (Kling 2.6) : la capsule       */
/*  flotte dans le vide noir, la caméra en fait le tour puis entre     */
/*  par la fenêtre jusqu'à l'intérieur chaleureux.                     */
/*                                                                     */
/*  Conforme au playbook premium-product-site :                        */
/*   • <canvas> + frames WebP préchargées (jamais de <video>)          */
/*   • boucle requestAnimationFrame + getBoundingClientRect()          */
/*     (aucun écouteur d'événement scroll)                             */
/*   • dessin "cover" centré, fond noir pur derrière chaque frame      */
/*                                                                     */
/*  Optimisé léger (~20 pouces) : 121 frames WebP 1440px (~2,9 Mo),    */
/*  DPR plafonné, rendu désynchronisé, boucle en veille hors-écran.    */
/* ------------------------------------------------------------------ */

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";

const FRAME_COUNT = 121;
const framePath = (i: number) =>
  `/frames/frame_${String(i + 1).padStart(4, "0")}.webp`;

export default function CapsuleFrameCanvas({
  progress,
}: {
  progress: MotionValue<number>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const images: HTMLImageElement[] = new Array(FRAME_COUNT);
    const loaded: boolean[] = new Array(FRAME_COUNT).fill(false);
    let currentIdx = -1;
    // Frames source en 1920px : on rend jusqu'à DPR 2 pour un piqué net
    // (pas de pixels visibles) sur écrans Retina / haute densité.
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const sizeCanvas = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawCover = (img: HTMLImageElement) => {
      const cw = window.innerWidth;
      const ch = window.innerHeight;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, cw, ch);
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!iw || !ih) return;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    };

    // Dessine la frame demandée, ou la plus proche déjà chargée
    // (évite tout flash noir pendant le préchargement).
    const draw = (idx: number) => {
      let n = idx;
      if (!loaded[n]) {
        let lo = n;
        let hi = n;
        let found = -1;
        while (lo >= 0 || hi < FRAME_COUNT) {
          if (lo >= 0 && loaded[lo]) {
            found = lo;
            break;
          }
          if (hi < FRAME_COUNT && loaded[hi]) {
            found = hi;
            break;
          }
          lo--;
          hi++;
        }
        if (found < 0) return;
        n = found;
      }
      drawCover(images[n]);
      currentIdx = idx;
    };

    sizeCanvas();
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

    // Préchargement de toutes les frames. La 1re est prioritaire (1er rendu),
    // le reste en basse priorité pour ne pas saturer le réseau au chargement.
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = "async";
      // fetchPriority n'est pas typé partout — affectation souple.
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority =
        i === 0 ? "high" : "low";
      img.onload = () => {
        loaded[i] = true;
        // 1er rendu, ou remplacement d'une frame de repli par la frame exacte.
        if (currentIdx < 0) draw(0);
        else if (i === currentIdx) draw(currentIdx);
      };
      img.src = framePath(i);
      images[i] = img;
    }

    // Pas de boucle rAF ni de getBoundingClientRect ici : on s'abonne à la
    // MotionValue `progress` (alimentée par l'unique rAF du hero). framer ne
    // notifie que sur changement → aucun redraw quand on ne scrolle pas.
    const render = (p: number) => {
      const target = Math.round(Math.min(1, Math.max(0, p)) * (FRAME_COUNT - 1));
      if (target !== currentIdx) draw(target);
    };
    render(progress.get());
    const unsubscribe = progress.on("change", render);

    const onResize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      sizeCanvas();
      draw(currentIdx < 0 ? 0 : currentIdx);
    };
    window.addEventListener("resize", onResize);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", onResize);
    };
  }, [progress]);

  return <canvas ref={canvasRef} className="block h-full w-full" aria-hidden />;
}
