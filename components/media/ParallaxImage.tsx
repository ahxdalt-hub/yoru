"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, MOTION_QUERIES } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  caption?: string;
  credit?: string;
  className?: string;
  imgClassName?: string;
  strength?: number;
  grain?: boolean;
  frame?: boolean;
}

export function ParallaxImage({
  src,
  alt,
  ratio = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  caption,
  credit,
  className,
  imgClassName,
  strength = 10,
  grain = true,
  frame = true,
}: ParallaxImageProps) {
  const frameRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const figure = frameRef.current;
    const inner = innerRef.current;
    if (!figure || !inner) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_QUERIES.desktop, () => {
      const tween = gsap.fromTo(
        inner,
        { yPercent: -strength },
        {
          yPercent: strength,
          ease: "none",
          scrollTrigger: {
            trigger: figure,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [strength]);

  return (
    <figure ref={frameRef} className={className}>
      <div
        className={cn(
          "group relative overflow-hidden bg-ink-2",
          ratio
        )}
      >
        <div ref={innerRef} className="absolute inset-x-0 -inset-y-[12%]">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={cn("object-cover", imgClassName)}
          />
        </div>
        {grain && <span aria-hidden="true" className="plate-grain" />}
        {frame && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 border border-paper/10"
          />
        )}
      </div>
      {(caption || credit) && (
        <figcaption className="mt-3 flex flex-col gap-1 text-label text-mist/65 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          {caption && <span>{caption}</span>}
          {credit && <span className="sm:shrink-0 sm:text-right">{credit}</span>}
        </figcaption>
      )}
    </figure>
  );
}
