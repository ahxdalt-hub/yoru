"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { BrandMark } from "./BrandMark";
import { cn } from "@/lib/utils";

interface LogoProps {
  tone?: "dark" | "light";
  wordmark?: boolean;
  className?: string;
  onNavigate?: () => void;
}

export function Logo({
  tone = "dark",
  wordmark = true,
  className,
  onNavigate,
}: LogoProps) {
  const [perked, setPerked] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 260, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 260, damping: 18 });

  function handleMove(event: React.PointerEvent<HTMLAnchorElement>) {
    if (reduce || event.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 28);
    rotateX.set(-py * 24);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
    setPerked(false);
  }

  return (
    <Link
      ref={ref}
      href="/"
      aria-label="YORU — home"
      onClick={onNavigate}
      onPointerEnter={() => setPerked(true)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn(
        "group inline-flex select-none items-center gap-3",
        className
      )}
    >
      <span style={{ perspective: 520 }} className="inline-flex">
        <motion.span
          style={{
            rotateX: springX,
            rotateY: springY,
            transformStyle: "preserve-3d",
          }}
          animate={{
            scale: perked ? 1.07 : 1,
            y: perked ? -1 : 0,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 17 }}
          className="inline-flex"
        >
          <motion.span
            animate={{
              filter: perked
                ? "drop-shadow(0 7px 9px rgba(0,0,0,0.45))"
                : "drop-shadow(0 0 0px rgba(0,0,0,0))",
            }}
            transition={{ duration: 0.35 }}
            className="inline-flex"
          >
            <BrandMark
              tone={tone}
              perked={perked}
              className="h-8 md:h-9"
            />
          </motion.span>
        </motion.span>
      </span>

      {wordmark && (
        <span className="flex items-baseline gap-2">
          <span
            className={cn(
              "font-sans text-[15px] font-semibold leading-none tracking-[0.34em]",
              tone === "light" ? "text-ink" : "text-paper"
            )}
          >
            YORU
          </span>
          <span
            className={cn(
              "jp text-[13px] leading-none",
              tone === "light" ? "text-ink/65" : "text-paper/55"
            )}
          >
            夜
          </span>
        </span>
      )}
    </Link>
  );
}
