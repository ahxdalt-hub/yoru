"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface CaseMediaProps {
  src: string;
  alt: string;
  caption?: string;
  label?: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  reveal?: boolean;
  tone?: "dark" | "light";
  grain?: boolean;
  className?: string;
  imgClassName?: string;
}

export function CaseMedia({
  src,
  alt,
  caption,
  label,
  ratio = "aspect-[16/10]",
  sizes = "(min-width: 1024px) 72vw, 100vw",
  priority = false,
  reveal = true,
  tone = "dark",
  grain = false,
  className,
  imgClassName,
}: CaseMediaProps) {
  const reduce = useReducedMotion();
  const animate = reveal && !reduce;

  return (
    <figure className={className}>
      <div
        className={cn(
          "group relative overflow-hidden",
          tone === "light" ? "bg-paper-2" : "bg-ink-2",
          ratio
        )}
      >
        <motion.div
          className="absolute inset-0"
          initial={animate ? { clipPath: "inset(0 0 100% 0)" } : false}
          whileInView={
            animate ? { clipPath: "inset(0 0 0% 0)" } : undefined
          }
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: 1.15, ease: EASE.expo }}
        >
          <motion.div
            className="absolute inset-0"
            initial={animate ? { scale: 1.08 } : false}
            whileInView={animate ? { scale: 1 } : undefined}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 1.5, ease: EASE.expo }}
          >
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes={sizes}
              className={cn(
                "object-cover object-top transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]",
                imgClassName
              )}
            />
          </motion.div>
        </motion.div>
        {grain && <span aria-hidden="true" className="plate-grain" />}
      </div>
      {(caption || label) && (
        <figcaption
          className={cn(
            "mt-3 flex flex-col gap-1 text-label sm:flex-row sm:items-start sm:justify-between sm:gap-6",
            tone === "light" ? "text-ink/65" : "text-mist/65"
          )}
        >
          {caption && <span>{caption}</span>}
          {label && <span className="sm:shrink-0">{label}</span>}
        </figcaption>
      )}
    </figure>
  );
}
