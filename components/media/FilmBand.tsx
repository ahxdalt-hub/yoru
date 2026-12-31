"use client";

import { motion, useReducedMotion } from "motion/react";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import type { FilmClip } from "@/lib/media";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface FilmBandProps {
  clip: FilmClip;
  caption: string;
  credit: string;
  ratio?: string;
  videoClassName?: string;
  className?: string;
  priority?: boolean;
  rootMargin?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  frame?: boolean;
}

export function FilmBand({
  clip,
  caption,
  credit,
  ratio = "aspect-[16/10] lg:aspect-[21/9]",
  videoClassName,
  className,
  priority = false,
  rootMargin = "240px 0px",
  eyebrow,
  title,
  frame = true,
}: FilmBandProps) {
  const reduce = useReducedMotion();

  return (
    <figure className={className}>
      <motion.div
        className={cn(
          "group relative overflow-hidden bg-ink-2",
          ratio
        )}
        initial={
          reduce ? false : { clipPath: "inset(0 0 100% 0)", opacity: 0.75 }
        }
        whileInView={
          reduce ? undefined : { clipPath: "inset(0 0 0% 0)", opacity: 1 }
        }
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 1.2, ease: EASE.expo }}
      >
        <CinematicVideo
          clip={clip}
          videoClassName={videoClassName}
          priority={priority}
          rootMargin={rootMargin}
        />

        {(eyebrow || title) && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-ink/10"
          />
        )}
        <span aria-hidden="true" className="plate-grain" />
        {frame && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 border border-paper/10 sm:inset-6"
          />
        )}

        {title && (
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            {eyebrow && (
              <p className="text-label text-paper/70">{eyebrow}</p>
            )}
            <p className="mt-3 max-w-2xl font-serif text-[clamp(1.9rem,4.6vw,4rem)] leading-[1.02] tracking-[-0.03em] text-paper">
              {title}
            </p>
          </div>
        )}
      </motion.div>
      <figcaption className="mt-3 flex flex-col gap-1 text-label text-mist/65 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <span>{caption}</span>
        <span className="sm:shrink-0 sm:text-right">{credit}</span>
      </figcaption>
    </figure>
  );
}
