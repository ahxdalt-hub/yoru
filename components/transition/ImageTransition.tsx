"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/lib/motion";

interface TransitionRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface TransitionPayload {
  href: string;
  src: string;
  label?: string;
  rect: TransitionRect;
  fromPath: string;
}

interface TransitionContextValue {
  begin: (payload: TransitionPayload) => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function useImageTransition() {
  return useContext(TransitionContext);
}

const PUSH_DELAY = 380;
const REVEAL_DURATION = 480;

export function ImageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [payload, setPayload] = useState<TransitionPayload | null>(null);
  const [revealed, setRevealed] = useState(false);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }, []);

  const cancel = useCallback(() => {
    clearTimers();
    setPayload(null);
    setRevealed(false);
  }, [clearTimers]);

  const begin = useCallback(
    (next: TransitionPayload) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(next.href);
        return;
      }
      clearTimers();
      setRevealed(false);
      setPayload(next);
      timers.current.push(
        window.setTimeout(() => {
          router.push(next.href);
        }, PUSH_DELAY)
      );
      // Safety net if navigation is interrupted or never resolves.
      timers.current.push(
        window.setTimeout(() => {
          setPayload((current) => (current === next ? null : current));
          setRevealed(false);
        }, 4600)
      );
    },
    [clearTimers, router]
  );

  useEffect(() => {
    if (!payload || revealed) return;
    if (pathname !== payload.fromPath) {
      setRevealed(true);
      const timer = window.setTimeout(() => {
        setPayload(null);
        setRevealed(false);
      }, REVEAL_DURATION);
      timers.current.push(timer);
      return () => window.clearTimeout(timer);
    }
  }, [pathname, payload, revealed]);

  // Browser back/forward while a transition is in flight should cancel it.
  useEffect(() => {
    if (!payload || revealed) return;
    const onPop = () => cancel();
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [payload, revealed, cancel]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  let initialClip = "inset(0px 0px 0px 0px)";
  if (payload && !revealed) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const r = payload.rect;
    initialClip = `inset(${Math.max(0, r.top)}px ${Math.max(0, vw - r.left - r.width)}px ${Math.max(0, vh - r.top - r.height)}px ${Math.max(0, r.left)}px)`;
  }

  return (
    <TransitionContext.Provider value={{ begin }}>
      {children}
      <AnimatePresence>
        {payload && (
          <motion.div
            key="image-transition"
            data-route-transition
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[95] overflow-hidden bg-ink will-change-[clip-path]"
            initial={{ clipPath: initialClip, opacity: 1 }}
            animate={
              revealed
                ? { clipPath: "inset(0px 0px 0px 0px)", opacity: 0 }
                : { clipPath: "inset(0px 0px 0px 0px)", opacity: 1 }
            }
            transition={{
              duration: revealed ? REVEAL_DURATION / 1000 : PUSH_DELAY / 1000,
              ease: EASE.expo,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={payload.src}
              alt=""
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/10" />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-5 text-label text-paper/65 sm:p-8">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-shu" />
                Opening case study
              </span>
              <span>YORU — 夜</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 pb-10 sm:p-10">
              <div>
                <span className="text-label text-paper/65">
                  Case study — 作品
                </span>
                <p className="mt-3 font-serif text-4xl tracking-tight text-paper sm:text-6xl">
                  {payload.label}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}
