"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

export function MotionProvider() {
  const pathname = usePathname();

  // Refresh ScrollTrigger after route changes and once fonts/images settle.
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });

    const raf = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    const settle = window.setTimeout(() => ScrollTrigger.refresh(), 420);
    const late = window.setTimeout(() => ScrollTrigger.refresh(), 1200);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
    }

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      window.clearTimeout(late);
      window.removeEventListener("load", onLoad);
    };
  }, [pathname]);

  // Smooth in-page anchors without hijacking native page scrolling.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as Element | null;
      const anchor = target?.closest?.('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const id = decodeURIComponent(href.slice(1));
      const element = document.getElementById(id);
      if (!element) return;

      event.preventDefault();
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      element.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", href);

      if (anchor.classList.contains("skip-link")) {
        (element as HTMLElement).focus({ preventScroll: true });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
