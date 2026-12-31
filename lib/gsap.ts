import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const MOTION_QUERIES = {
  reduce: "(prefers-reduced-motion: reduce)",
  desktop:
    "(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  desktopFine:
    "(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  wide: "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
};

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(MOTION_QUERIES.reduce).matches;
}

export { gsap, ScrollTrigger };
