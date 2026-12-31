"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type CursorMode = "default" | "hover" | "label" | "native" | "hidden";

interface CursorInfo {
  mode: CursorMode;
  label?: string;
}

function getCursorInfo(target: EventTarget | null): CursorInfo {
  if (!(target instanceof Element)) return { mode: "hidden" };

  if (
    target.closest(
      'input, textarea, select, [contenteditable="true"], [data-cursor="native"]'
    )
  ) {
    return { mode: "native" };
  }

  const labelled = target.closest<HTMLElement>("[data-cursor-label]");
  if (labelled) {
    return {
      mode: "label",
      label: labelled.dataset.cursorLabel || "View",
    };
  }

  if (target.closest('[data-cursor="view"]')) {
    return { mode: "label", label: "View" };
  }

  if (
    target.closest(
      'a, button, [role="button"], summary, label, [data-cursor="hover"]'
    )
  ) {
    return { mode: "hover" };
  }

  return { mode: "default" };
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [info, setInfo] = useState<CursorInfo>({ mode: "hidden" });
  const [pressed, setPressed] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)"
    );
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      setInfo({ mode: "hidden" });
      return;
    }

    const root = document.documentElement;
    root.classList.add("custom-cursor-enabled");

    let targetX = -100;
    let targetY = -100;
    let dotX = -100;
    let dotY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let lastTime = 0;
    let hasPointer = false;

    const tick = (time: number) => {
      const dt = Math.min(0.05, (time - (lastTime || time)) / 1000);
      lastTime = time;

      const dotEase = 1 - Math.pow(0.0001, dt);
      const ringEase = 1 - Math.pow(0.05, dt);

      dotX += (targetX - dotX) * dotEase;
      dotY += (targetY - dotY) * dotEase;
      ringX += (targetX - ringX) * ringEase;
      ringY += (targetY - ringY) * ringEase;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      const dotDistance = Math.abs(targetX - dotX) + Math.abs(targetY - dotY);
      const ringDistance = Math.abs(targetX - ringX) + Math.abs(targetY - ringY);

      if (dotDistance > 0.1 || ringDistance > 0.1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
        lastTime = 0;
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!hasPointer) {
        hasPointer = true;
        dotX = targetX;
        dotY = targetY;
        ringX = targetX;
        ringY = targetY;
        setVisible(true);
      }
      setInfo(getCursorInfo(event.target));
      schedule();
    };

    const onOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      setInfo(getCursorInfo(event.target));
    };

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      setPressed(true);
    };
    const onUp = () => setPressed(false);

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const onBlur = () => setVisible(false);
    const onFocus = () => {
      if (hasPointer) setVisible(true);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);

    return () => {
      root.classList.remove("custom-cursor-enabled");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const hidden = info.mode === "hidden" || info.mode === "native";
  const isLabel = info.mode === "label";
  const isHover = info.mode === "hover";

  return (
    <div
      aria-hidden="true"
      data-pressed={pressed ? "true" : "false"}
      className="pointer-events-none fixed inset-0 z-[120] select-none"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.2s linear" }}
    >
      <div
        ref={dotRef}
        className="fixed left-0 top-0"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        <div style={{ transform: "translate(-50%, -50%)" }}>
          <span
            className={cn(
              "block h-1.5 w-1.5 rounded-full bg-white mix-blend-difference transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
              hidden || isLabel
                ? "scale-0 opacity-0"
                : isHover
                  ? "scale-[1.35] opacity-100"
                  : "scale-100 opacity-100"
            )}
          />
        </div>
      </div>

      <div
        ref={ringRef}
        className="fixed left-0 top-0"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        <div className="relative" style={{ transform: "translate(-50%, -50%)" }}>
          <span
            className={cn(
              "block rounded-full border border-white/70 mix-blend-difference transition-[transform,opacity,background-color,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              "h-9 w-9",
              hidden || isLabel ? "scale-50 opacity-0" : "opacity-100",
              isHover && "scale-[1.55] border-white/90 bg-white/15",
              pressed && "!scale-[0.82]"
            )}
          />
          <span
            className={cn(
              "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-paper px-3.5 py-2 text-[10px] uppercase leading-none tracking-[0.18em] text-ink shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
              isLabel && !hidden
                ? "scale-100 opacity-100"
                : "scale-90 opacity-0"
            )}
          >
            {info.label ?? "View"}
          </span>
        </div>
      </div>
    </div>
  );
}
