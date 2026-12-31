"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "yoru:intro-seen";
const HOLD_MS = 1900;
const EASE = [0.16, 1, 0.3, 1] as const;

export function CinematicIntro() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);

  const dismiss = useCallback(() => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage unavailable — the intro simply plays again next visit.
    }
  }, []);

  useEffect(() => {
    if (reduce) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // ignore
    }
    setVisible(true);
    const timer = window.setTimeout(dismiss, HOLD_MS);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [reduce, dismiss]);

  useEffect(() => {
    if (!visible) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cinematic-intro"
          role="presentation"
          onClick={dismiss}
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col justify-between overflow-hidden bg-ink px-5 pb-5 pt-5 sm:px-8 lg:px-12"
        >
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.06, scale: 1 }}
            transition={{ duration: 2.2, ease: EASE }}
            className="jp pointer-events-none absolute -right-[6vw] top-1/2 -translate-y-1/2 select-none text-[68vw] leading-none text-paper"
          >
            夜
          </motion.span>

          <div className="relative z-10 flex items-start justify-between text-label text-mist/65">
            <span>YORU 夜</span>
            <span className="hidden sm:block">Click or press any key to skip</span>
          </div>

          <div className="relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              className="text-label text-mist/65"
            >
              An independent practice — made after dark
            </motion.p>

            <div className="mt-4 flex items-baseline gap-3 sm:gap-5">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  initial={{ y: "108%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.95, delay: 0.18, ease: EASE }}
                  className="block font-serif text-[clamp(4.5rem,17vw,13rem)] leading-[0.82] tracking-[-0.035em] text-paper"
                >
                  YORU
                </motion.span>
              </span>
              <motion.span
                initial={{ opacity: 0, scale: 0.86, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.42, ease: EASE }}
                className="jp text-[clamp(2rem,6vw,4.5rem)] leading-none text-shu"
              >
                夜
              </motion.span>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.95, delay: 0.3, ease: EASE }}
              className="mt-6 h-px w-full max-w-md origin-left bg-paper/20"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-5 max-w-xs text-sm leading-relaxed text-mist/70"
            >
              Software, brands and experiments — built carefully, shipped
              honestly.
            </motion.p>
          </div>

          <div className="relative z-10">
            <div className="h-px w-full overflow-hidden bg-paper/15">
              <motion.div
                className="h-full w-full origin-left bg-shu"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: HOLD_MS / 1000, ease: "linear" }}
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-label text-mist/65">
              <span>Loading the night</span>
              <span className="jp text-xs text-mist/65">夜の仕事</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
