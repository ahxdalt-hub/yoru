"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface RevealFrameProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function RevealFrame({ children, className, delay = 0 }: RevealFrameProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={
        reduce ? false : { clipPath: "inset(0 0 100% 0)", opacity: 0.75 }
      }
      whileInView={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.15, ease: EASE.expo, delay }}
    >
      {children}
    </motion.div>
  );
}
