import { cn } from "@/lib/utils";

/**
 * Marque WeCap's recréée en SVG (transparent, currentColor) — fidèle au logo
 * fourni : capsule/pilule verticale contenant un dormeur sous un croissant de
 * lune et des étoiles. Utilisée dans la navbar, le footer et les favicons.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 64"
      className={className}
      role="img"
      aria-label="WeCap's"
      fill="none"
    >
      {/* coque capsule */}
      <rect
        x="5.5"
        y="3.5"
        width="37"
        height="57"
        rx="18.5"
        stroke="currentColor"
        strokeWidth="3"
      />
      {/* croissant de lune */}
      <path
        d="M33.5 13.2a6.4 6.4 0 1 0 4.2 9.1 7.8 7.8 0 0 1-4.2-9.1Z"
        fill="currentColor"
      />
      {/* étoiles */}
      <circle cx="16" cy="16.5" r="1.15" fill="currentColor" />
      <circle cx="21.5" cy="12.5" r="0.8" fill="currentColor" />
      <circle cx="14.5" cy="24" r="0.8" fill="currentColor" />
      {/* lit */}
      <rect x="11" y="45" width="26" height="3.6" rx="1.8" fill="currentColor" />
      <rect x="12" y="48.4" width="3.2" height="6" rx="1.2" fill="currentColor" />
      <rect x="32.8" y="48.4" width="3.2" height="6" rx="1.2" fill="currentColor" />
      {/* oreiller + dormeur (tête + couverture) */}
      <circle cx="17" cy="41.5" r="3.1" fill="currentColor" />
      <path
        d="M20 45c4.4-3.4 11-2.7 14 0v0H20Z"
        fill="currentColor"
        opacity="0.92"
      />
    </svg>
  );
}

export function Logo({
  className,
  withWordmark = true,
  wordmarkClassName,
}: {
  className?: string;
  withWordmark?: boolean;
  wordmarkClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-8 w-auto text-cream" />
      {withWordmark && (
        <span
          className={cn(
            "font-heading text-lg font-bold tracking-tight text-cream",
            wordmarkClassName
          )}
        >
          WE&nbsp;CAP&rsquo;S
        </span>
      )}
    </span>
  );
}
