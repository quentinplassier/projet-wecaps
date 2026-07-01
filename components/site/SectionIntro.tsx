import { Reveal } from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

/**
 * En-tête de section éditorial : index chiffré + filet doré + intitulé en
 * capitales espacées, puis grand titre serif et chapô. Sobre, premium.
 */
export function SectionIntro({
  index,
  label,
  title,
  lead,
  align = "left",
  className,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  lead?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      <Reveal>
        <div className="mb-7 flex items-center gap-4">
          <span className="font-sans text-xs tabular-nums tracking-[0.3em] text-amber-400/80">
            {index}
          </span>
          <span className="gold-rule h-px w-12" />
          <span className="text-[11px] font-medium uppercase tracking-[0.34em] text-mist">
            {label}
          </span>
        </div>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="max-w-3xl text-balance text-4xl font-medium leading-[1.04] tracking-[-0.01em] text-cream md:text-[3.4rem]">
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={0.12}>
          <p
            className={cn(
              "mt-6 text-pretty text-base leading-relaxed text-mist md:text-lg",
              align === "center" ? "max-w-2xl" : "max-w-xl"
            )}
          >
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}
