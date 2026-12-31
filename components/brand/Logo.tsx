"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { BrandMark } from "./BrandMark";
import { cn } from "@/lib/utils";

interface LogoProps {
  tone?: "dark" | "light";
  wordmark?: boolean;
  className?: string;
  onNavigate?: () => void;
}

const TILT_SPRING = { stiffness: 260, damping: 18 };
const GAZE_SPRING = { stiffness: 210, damping: 20, mass: 0.6 };
const PEEK_SPRING = { stiffness: 150, damping: 20, mass: 0.8 };
const SCROLL_SPRING = { stiffness: 120, damping: 22, mass: 0.9 };

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function Logo({
  tone = "dark",
  wordmark = true,
  className,
  onNavigate,
}: LogoProps) {
  const [perked, setPerked] = useState(false);
  const perkedRef = useRef(false);
  const lastActivityRef = useRef(0);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);

  // Hover-driven 3D tilt.
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, TILT_SPRING);
  const springY = useSpring(rotateY, TILT_SPRING);

  // Where the eyes look (-1..1, y positive is down).
  const gazeTargetX = useMotionValue(0);
  const gazeTargetY = useMotionValue(0);
  const gazeX = useSpring(gazeTargetX, GAZE_SPRING);
  const gazeY = useSpring(gazeTargetY, GAZE_SPRING);

  // Eye openness (0 = slit, 1 = wide).
  const peekTarget = useMotionValue(0.2);
  const peek = useSpring(peekTarget, PEEK_SPRING);

  // Blink blends over openness.
  const blink = useMotionValue(0);
  const eyesOpen = useTransform(
    [peek, blink],
    ([latestPeek, latestBlink]) =>
      Math.max(0, (latestPeek as number) * (1 - (latestBlink as number)))
  );

  // Scroll reaction (-1 = up, 1 = down), spring-damped on stop.
  const scrollTarget = useMotionValue(0);
  const scrollAxis = useSpring(scrollTarget, SCROLL_SPRING);
  const gazeYWithScroll = useTransform(
    [gazeY, scrollAxis],
    ([gy, s]) => clamp((gy as number) + (s as number) * 0.7, -1, 1)
  );
  const earFlatten = useTransform(scrollAxis, (value) =>
    Math.min(1, Math.abs(value))
  );
  const scrollTilt = useTransform(scrollAxis, [-1, 1], [9, -9]);
  const rotateXCombined = useTransform(
    [springX, scrollTilt],
    ([hoverTilt, scroll]) => (hoverTilt as number) + (scroll as number)
  );
  const scrollSquash = useTransform(scrollAxis, [-1, 1], [1.035, 0.97]);
  const scrollBob = useTransform(scrollAxis, [-1, 1], [-1.2, 1.2]);

  // Track the cursor anywhere on the page: eyes follow it, peek open while it moves.
  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;

    let idleTimer = 0;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) return;

      lastActivityRef.current = performance.now();

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = event.clientX - cx;
      const dy = event.clientY - cy;
      const distance = Math.hypot(dx, dy);

      gazeTargetX.set(Math.tanh(dx / 320));
      gazeTargetY.set(Math.tanh(dy / 280));

      if (!perkedRef.current) {
        const proximity = 1 / (1 + distance / 420);
        peekTarget.set(0.42 + proximity * 0.5);
      }

      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (perkedRef.current) return;
        peekTarget.set(0.2);
        gazeTargetX.set(0);
        gazeTargetY.set(0);
      }, 1600);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.clearTimeout(idleTimer);
    };
  }, [reduce, gazeTargetX, gazeTargetY, peekTarget]);

  // Natural blinking.
  useEffect(() => {
    if (reduce) return;
    let cancelled = false;
    let timer = 0;
    let controls: ReturnType<typeof animate> | undefined;

    const schedule = () => {
      const delay = 2800 + Math.random() * 3600;
      timer = window.setTimeout(() => {
        if (cancelled) return;
        controls = animate(blink, [0, 1, 0], {
          duration: 0.42,
          times: [0, 0.4, 1],
          ease: [0.4, 0, 0.2, 1],
        });
        schedule();
      }, delay);
    };

    schedule();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      controls?.stop();
      blink.set(0);
    };
  }, [reduce, blink]);

  // Idle peek: when nothing is happening, the mark still peeks around occasionally.
  useEffect(() => {
    if (reduce) return;
    let cancelled = false;
    let nextTimer = 0;
    let closeTimer = 0;

    function scheduleNext() {
      nextTimer = window.setTimeout(runPeek, 3600 + Math.random() * 3200);
    }

    function runPeek() {
      if (cancelled) return;
      if (
        perkedRef.current ||
        performance.now() - lastActivityRef.current < 2200
      ) {
        scheduleNext();
        return;
      }

      const startedAt = performance.now();
      peekTarget.set(0.62);
      gazeTargetX.set((Math.random() * 2 - 1) * 0.55);
      gazeTargetY.set((Math.random() * 2 - 1) * 0.25);

      closeTimer = window.setTimeout(() => {
        if (cancelled) return;
        if (perkedRef.current || lastActivityRef.current > startedAt) {
          scheduleNext();
          return;
        }
        peekTarget.set(0.2);
        gazeTargetX.set(0);
        gazeTargetY.set(0);
        scheduleNext();
      }, 1400);
    }

    scheduleNext();
    return () => {
      cancelled = true;
      window.clearTimeout(nextTimer);
      window.clearTimeout(closeTimer);
    };
  }, [reduce, peekTarget, gazeTargetX, gazeTargetY]);

  // Scroll reaction: lean, squash and sweep ears with scroll velocity.
  useEffect(() => {
    if (reduce) return;
    let lastY = window.scrollY;
    let lastTime = performance.now();
    let stopTimer = 0;

    const onScroll = () => {
      const now = performance.now();
      const y = window.scrollY;
      const dt = Math.min(64, Math.max(16, now - lastTime));
      const velocity = ((y - lastY) / dt) * 1000;
      lastY = y;
      lastTime = now;
      lastActivityRef.current = now;

      scrollTarget.set(clamp(velocity / 2000, -1, 1));
      window.clearTimeout(stopTimer);
      stopTimer = window.setTimeout(() => scrollTarget.set(0), 140);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(stopTimer);
      scrollTarget.set(0);
    };
  }, [reduce, scrollTarget]);

  function handleEnter() {
    perkedRef.current = true;
    lastActivityRef.current = performance.now();
    setPerked(true);
    peekTarget.set(1);
  }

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
    perkedRef.current = false;
    setPerked(false);
    rotateX.set(0);
    rotateY.set(0);
    peekTarget.set(0.2);
  }

  return (
    <Link
      ref={ref}
      href="/"
      aria-label="YORU — home"
      onClick={onNavigate}
      onPointerEnter={handleEnter}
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
            rotateX: rotateXCombined,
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
            style={{ y: scrollBob, scaleY: scrollSquash }}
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
              peek={eyesOpen}
              gazeX={gazeX}
              gazeY={gazeYWithScroll}
              earFlatten={earFlatten}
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
