"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { gsap, MOTION_QUERIES } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { cn, nodeToText } from "@/lib/utils";

interface TextRevealProps {
  lines: React.ReactNode[];
  as?: "div" | "p" | "h1" | "h2" | "h3";
  id?: string;
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  ariaLabel?: string;
  /** Scroll-scrubbed tracking transition for editorial headings. */
  track?: { from: string; to: string };
}

export function TextReveal({
  lines,
  as = "div",
  id,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.08,
  ariaLabel,
  track,
}: TextRevealProps) {
  const reduce = useReducedMotion();
  const Tag = as;
  const rootRef = useRef<HTMLElement>(null);
  const trackFrom = track?.from;
  const trackTo = track?.to;

  useEffect(() => {
    if (!trackFrom || !trackTo) return;
    const element = rootRef.current;
    if (!element) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_QUERIES.desktop, () => {
      const tween = gsap.fromTo(
        element,
        { letterSpacing: trackFrom },
        {
          letterSpacing: trackTo,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            end: "top 38%",
            scrub: 0.8,
          },
        }
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [trackFrom, trackTo]);

  const isHeading = as === "h1" || as === "h2" || as === "h3";
  const label =
    ariaLabel ??
    (isHeading ? lines.map(nodeToText).join(" ").replace(/\s+/g, " ").trim() : undefined);

  return (
    <Tag
      ref={rootRef as never}
      id={id}
      className={className}
      aria-label={label}
    >
      {lines.map((line, index) => (
        <motion.span
          key={index}
          className={cn("block overflow-hidden pb-[0.09em]", lineClassName)}
          initial={reduce ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        >
          <motion.span
            className="block will-change-transform"
            variants={{ hidden: { y: "110%" }, visible: { y: "0%" } }}
            transition={{
              duration: 0.95,
              ease: EASE.expo,
              delay: delay + index * stagger,
            }}
          >
            {line}
          </motion.span>
        </motion.span>
      ))}
    </Tag>
  );
}
