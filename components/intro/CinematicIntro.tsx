"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { gsap } from "@/lib/gsap";
import type { IntroSceneController } from "./introScene";

const STORAGE_KEY = "yoru:intro-day";
const INTRO_PHOTO = "/media/intro/night-plate.jpg";
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function isLocalHost() {
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" || host === "::1" || host === "[::1]";
}

function todayKey() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function shouldPlayIntro() {
  try {
    const force = new URLSearchParams(window.location.search).get("intro");
    if (force === "0") return false;
    if (force === "1") return true;
  } catch {
    // ignore malformed URL
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  if (isLocalHost()) return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== todayKey();
  } catch {
    return true;
  }
}

function markIntroSeen() {
  if (isLocalHost()) return;
  try {
    if (new URLSearchParams(window.location.search).get("intro") === "1") return;
  } catch {
    // ignore
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, todayKey());
  } catch {
    // storage unavailable
  }
}

export function CinematicIntro() {
  const [active, setActive] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<IntroSceneController | null>(null);

  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined") return;
    if (shouldPlayIntro()) setActive(true);
  }, []);

  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (!active) return;
    const overlay = overlayRef.current;
    if (!overlay) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    let cancelled = false;
    let closed = false;
    let controller: IntroSceneController | null = null;
    let tl: ReturnType<typeof gsap.timeline> | null = null;

    const cleanupScene = () => {
      if (controller) {
        controller.dispose();
        controller = null;
      }
      sceneRef.current = null;
    };

    const finish = () => {
      cleanupScene();
      setActive(false);
    };

    const close = (skipped: boolean) => {
      if (closed) return;
      closed = true;
      markIntroSeen();
      if (skipped) {
        tl?.kill();
        tl = null;
        gsap.to(overlay, {
          yPercent: -100,
          duration: 0.22,
          ease: "power3.inOut",
          onComplete: finish,
        });
      } else {
        finish();
      }
    };

    skipRef.current = () => close(true);

    const onPointerDown = () => close(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "Escape" ||
        event.key === "Enter" ||
        event.key === " " ||
        event.key === "Spacebar"
      ) {
        event.preventDefault();
        close(true);
      }
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const scene = sceneRef.current;
      if (!scene) return;
      scene.state.pointerX =
        (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      scene.state.pointerY =
        -(event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    overlay.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const buildTimeline = () => {
      if (cancelled || closed) return;

      const el = (name: string) =>
        overlay.querySelector<HTMLElement>(`[data-intro="${name}"]`);
      const list = (name: string) =>
        Array.from(overlay.querySelectorAll<HTMLElement>(`[data-intro="${name}"]`));

      const rail = el("rail");
      const frame = el("frame");
      const seam = el("seam");
      const caption = el("caption");
      const stamp = el("stamp");
      const rule = el("rule");
      const copy = el("copy");
      const vertical = el("vertical");
      const progressRow = el("progress-row");
      const progressFill = el("progress-fill");
      const progressCount = el("progress-count");
      const exitLine = el("exit-line");
      const letters = list("letter");

      gsap.set(progressFill, { scaleX: 0 });

      const sceneState = controller?.state;
      if (sceneState) {
        gsap.set(sceneState, {
          cameraZ: 15.8,
          gateOpen: 0,
          photoOpacity: 0,
          photoScale: 1.15,
          plaqueZ: -3.2,
          plaqueRotX: 0.26,
          plaqueRotY: -0.95,
          plaqueScale: 0.82,
          ringRot: -1.7,
          sealScale: 0,
          sheen: -1,
          exposure: 0.35,
          exit: 0,
          pointerX: 0,
          pointerY: 0,
        });
      }

      const timeline = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => close(false),
      });
      tl = timeline;

      timeline
        .fromTo(
          rail,
          { opacity: 0, y: -8 },
          { opacity: 1, y: 0, duration: 0.65 },
          0
        )
        .fromTo(frame, { opacity: 0 }, { opacity: 1, duration: 0.85 }, 0)
        .fromTo(
          seam,
          { opacity: 0, scaleY: 0.2 },
          { opacity: 1, scaleY: 1, duration: 0.65, ease: "power2.out" },
          0.02
        )
        .to(
          seam,
          { opacity: 0, scaleY: 0.5, duration: 0.42, ease: "power2.in" },
          0.58
        )
        .fromTo(
          caption,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.38
        )
        .fromTo(
          letters,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.05,
            stagger: 0.07,
            ease: "expo.out",
          },
          0.3
        )
        .fromTo(
          stamp,
          { opacity: 0, scale: 0.55, rotate: -8 },
          {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 0.9,
            ease: "back.out(2.1)",
          },
          0.68
        )
        .fromTo(
          rule,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 1.0 },
          0.52
        )
        .fromTo(
          copy,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.72
        )
        .fromTo(
          vertical,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.85 },
          0.52
        )
        .fromTo(
          progressRow,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.65 },
          0.58
        );

      let lastPct = -1;
      const progress = { value: 0 };
      timeline.to(
        progress,
        {
          value: 1,
          duration: 1.7,
          ease: "power1.inOut",
          onUpdate: () => {
            const p = progress.value;
            if (progressFill) {
              progressFill.style.transform = `scaleX(${p.toFixed(4)})`;
            }
            const pct = Math.round(p * 100);
            if (progressCount && pct !== lastPct) {
              lastPct = pct;
              progressCount.textContent = String(pct).padStart(3, "0");
            }
          },
        },
        0.55
      );

      if (sceneState) {
        timeline
          .to(sceneState, { cameraZ: 12.8, duration: 1.9, ease: "power2.out" }, 0.08)
          .to(sceneState, { gateOpen: 1, duration: 1.25, ease: "expo.out" }, 0.05)
          .to(sceneState, { photoOpacity: 0.95, duration: 1.35, ease: "power2.out" }, 0.08)
          .to(sceneState, { photoScale: 1.02, duration: 1.85, ease: "power2.out" }, 0.05)
          .to(sceneState, { exposure: 1.05, duration: 1.15, ease: "power2.out" }, 0.02)
          .to(sceneState, { plaqueZ: 0, duration: 1.25, ease: "expo.out" }, 0.15)
          .to(
            sceneState,
            {
              plaqueRotX: 0,
              plaqueRotY: 0,
              plaqueScale: 1,
              duration: 1.25,
              ease: "expo.out",
            },
            0.15
          )
          .to(sceneState, { ringRot: -0.35, duration: 1.55, ease: "expo.out" }, 0.22)
          .to(sceneState, { sheen: 1, duration: 1.2, ease: "power1.inOut" }, 0.45)
          .to(
            sceneState,
            { sealScale: 1, duration: 0.9, ease: "back.out(2.6)" },
            0.75
          )
          .to(
            sceneState,
            { sealScale: 1.14, duration: 0.14, ease: "power2.out" },
            2.24
          )
          .to(
            sceneState,
            { sealScale: 1, duration: 0.22, ease: "power2.inOut" },
            2.38
          )
          .to(sceneState, { exit: 1, duration: 0.42, ease: "power2.in" }, 2.38);
      }

      timeline
        .to(exitLine, { opacity: 1, duration: 0.01 }, 2.32)
        .fromTo(
          exitLine,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.3, ease: "power2.in" },
          2.32
        )
        .to(exitLine, { opacity: 0, duration: 0.18, ease: "linear" }, 2.62)
        .to(
          overlay,
          { yPercent: -100, duration: 0.42, ease: "power4.inOut" },
          2.38
        );
    };

    const createScene = async () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        buildTimeline();
        return;
      }

      const creation = (async () => {
        try {
          const mod = await import("./introScene");
          if (cancelled || closed) return null;
          return await mod.createIntroScene(canvas, { photoUrl: INTRO_PHOTO });
        } catch {
          return null;
        }
      })();

      const timeout = new Promise<null>((resolve) =>
        window.setTimeout(() => resolve(null), 1200)
      );
      const result = await Promise.race([creation, timeout]);

      if (cancelled || closed) {
        if (result) result.dispose();
        creation.then((late) => late?.dispose()).catch(() => {});
        return;
      }

      if (result === null) {
        creation.then((late) => late?.dispose()).catch(() => {});
      } else {
        controller = result;
        sceneRef.current = result;
      }

      buildTimeline();
    };

    void createScene();

    return () => {
      cancelled = true;
      closed = true;
      overlay.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointermove", onPointerMove);
      tl?.kill();
      tl = null;
      gsap.killTweensOf(overlay);
      cleanupScene();
      root.style.overflow = previousOverflow;
    };
  }, [active]);

  const handleSkip = useCallback(() => {
    skipRef.current();
  }, []);

  if (!active) return null;

  return (
    <div
      ref={overlayRef}
      role="presentation"
      aria-label="YORU intro — click or press any key to skip"
      onClick={handleSkip}
      className="fixed inset-0 z-[110] flex cursor-pointer select-none flex-col justify-between overflow-hidden bg-ink px-5 pb-5 pt-5 text-paper sm:px-8 sm:pb-7 sm:pt-7 lg:px-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_80%_at_52%_42%,rgba(241,237,228,0.08),transparent_62%)]"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 block h-full w-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_110%_at_50%_45%,transparent_46%,rgba(10,10,11,0.74)_100%)]"
      />
      <span aria-hidden="true" className="plate-grain" />

      <div
        aria-hidden="true"
        data-intro="frame"
        className="pointer-events-none absolute inset-3 border border-paper/10 sm:inset-5"
        style={{ opacity: 0 }}
      >
        <span className="absolute -left-px -top-px h-3 w-3 border-l border-t border-paper/35" />
        <span className="absolute -right-px -top-px h-3 w-3 border-r border-t border-paper/35" />
        <span className="absolute -bottom-px -left-px h-3 w-3 border-b border-l border-paper/35" />
        <span className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-paper/35" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36vh] w-px -translate-x-1/2 -translate-y-1/2"
      >
        <span
          data-intro="seam"
          className="block h-full w-full origin-center bg-gradient-to-b from-transparent via-paper/55 to-transparent"
          style={{ opacity: 0 }}
        />
      </div>

      <div
        data-intro="rail"
        className="relative z-10 flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.28em] text-mist/65"
        style={{ opacity: 0 }}
      >
        <span className="inline-flex items-center gap-2 text-paper/80">
          YORU <span className="jp text-xs tracking-normal text-shu">夜</span>
        </span>
        <span className="hidden sm:block">Click or press any key to skip</span>
      </div>

      <div
        data-intro="vertical"
        className="pointer-events-none absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 md:block lg:right-10"
        style={{ opacity: 0 }}
      >
        <div className="flex flex-col items-center gap-5">
          <span className="jp vertical-jp text-sm tracking-[0.45em] text-paper/60">
            夜の仕事
          </span>
          <span className="h-16 w-px bg-paper/15" />
          <span className="vertical-jp font-mono text-[9px] uppercase tracking-[0.35em] text-mist/50">
            Made after dark
          </span>
        </div>
      </div>

      <div className="relative z-10">
        <div className="mb-6 sm:mb-8">
          <p
            data-intro="caption"
            className="text-label text-mist/70"
            style={{ opacity: 0 }}
          >
            An independent practice — made after dark
          </p>

          <div className="mt-4 flex items-baseline gap-3 sm:gap-5">
            <span className="flex items-baseline font-serif text-[clamp(4.3rem,15.5vw,12.5rem)] leading-[0.82] tracking-[-0.04em] text-paper">
              {"YORU".split("").map((char, index) => (
                <span
                  key={index}
                  className="inline-block overflow-hidden pb-[0.07em] -mb-[0.07em]"
                >
                  <span
                    data-intro="letter"
                    className="inline-block will-change-transform"
                    style={{ opacity: 0 }}
                  >
                    {char}
                  </span>
                </span>
              ))}
            </span>
            <span
              data-intro="stamp"
              className="jp inline-block text-[clamp(2rem,6vw,4.6rem)] leading-none text-shu will-change-transform"
              style={{ opacity: 0 }}
            >
              夜
            </span>
          </div>

          <div
            data-intro="rule"
            className="mt-6 h-px w-full max-w-md origin-left bg-paper/20"
            style={{ opacity: 0 }}
          />
          <p
            data-intro="copy"
            className="mt-4 max-w-xs text-sm leading-relaxed text-mist/70"
            style={{ opacity: 0 }}
          >
            Software, brands and experiments — built carefully, shipped
            honestly.
          </p>
        </div>

        <div data-intro="progress-row" style={{ opacity: 0 }}>
          <div className="h-px w-full overflow-hidden bg-paper/15">
            <span
              data-intro="progress-fill"
              className="block h-full w-full origin-left bg-shu"
            />
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 text-label text-mist/65">
            <span>
              Loading the night — <span className="jp text-paper/70">夜</span>
            </span>
            <span className="font-mono tracking-[0.18em] text-paper/75">
              <span data-intro="progress-count">000</span>
            </span>
          </div>
        </div>
      </div>

      <span
        aria-hidden="true"
        data-intro="exit-line"
        className="pointer-events-none absolute inset-x-0 bottom-0 block h-[2px] origin-left bg-shu"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
