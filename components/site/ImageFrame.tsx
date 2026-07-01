import Image from "next/image";
import { cn } from "@/lib/utils";

/** Cadre image cinématique : remplissage, léger Ken-Burns, filet, scrim bas. */
export function ImageFrame({
  src,
  alt,
  className,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority,
  caption,
  kenburns = true,
  rounded = "rounded-[1.25rem]",
  scrim = true,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  caption?: React.ReactNode;
  kenburns?: boolean;
  rounded?: string;
  scrim?: boolean;
}) {
  return (
    <figure className={cn("relative overflow-hidden border border-white/10", rounded, className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", kenburns && "animate-kenburns")}
      />
      {scrim && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
      )}
      {caption && (
        <figcaption className="absolute inset-x-5 bottom-4 text-xs leading-relaxed text-cream/85">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
