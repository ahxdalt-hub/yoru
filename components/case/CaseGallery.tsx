"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { TextReveal } from "@/components/motion/TextReveal";
import type { Project } from "@/data/projects";
import { gsap, MOTION_QUERIES, ScrollTrigger } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface CaseGalleryProps {
  project: Project;
  tone?: "dark" | "light";
}

interface PinnedInfo {
  trigger: ScrollTrigger;
  getDistance: () => number;
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function CaseGallery({ project, tone = "dark" }: CaseGalleryProps) {
  const shots = project.shots;
  const total = shots.length;
  const isLight = tone === "light";
  const reduce = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const framesRef = useRef<Array<HTMLButtonElement | null>>([]);
  const pinnedInfo = useRef<PinnedInfo | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const overlayRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isOpen = lightboxIndex !== null;
  const activeShot = lightboxIndex !== null ? shots[lightboxIndex] : null;

  const borderClass = isLight ? "border-ink/15" : "border-paper/10";
  const mutedClass = isLight ? "text-ink/60" : "text-mist/65";
  const faintClass = isLight ? "text-ink/65" : "text-mist/65";
  const chipClass = isLight
    ? "bg-paper/95 text-ink"
    : "bg-ink/75 text-paper backdrop-blur-sm";
  const frameBgClass = isLight ? "bg-paper-2" : "bg-ink-2";
  const controlClass = isLight
    ? "border-ink/20 text-ink hover:border-ink/60 hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-25"
    : "border-paper/15 text-paper hover:border-shu hover:bg-shu disabled:pointer-events-none disabled:opacity-25";
  const progressTrackClass = isLight ? "bg-ink/15" : "bg-paper/15";

  // Scroll-driven horizontal travel on wide screens.
  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!section || !pin || !track) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_QUERIES.wide, () => {
      const getDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);
      if (getDistance() < 24) return;

      section.classList.add("is-pinned");

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "center center",
          end: () => "+=" + (getDistance() + window.innerHeight * 0.35),
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const distance = getDistance();
            const centerX = distance * self.progress + window.innerWidth / 2;
            let closest = 0;
            let min = Infinity;
            framesRef.current.forEach((frame, index) => {
              if (!frame) return;
              const center = frame.offsetLeft + frame.offsetWidth / 2;
              const delta = Math.abs(center - centerX);
              if (delta < min) {
                min = delta;
                closest = index;
              }
            });
            setActiveIndex((prev) => (prev === closest ? prev : closest));
          },
        },
      });

      if (tween.scrollTrigger) {
        pinnedInfo.current = {
          trigger: tween.scrollTrigger,
          getDistance,
        };
      }

      return () => {
        pinnedInfo.current = null;
        section.classList.remove("is-pinned");
      };
    });

    return () => {
      mm.revert();
      pinnedInfo.current = null;
      section.classList.remove("is-pinned");
    };
  }, [project.slug]);

  // Initial progress state for native horizontal scrolling.
  useEffect(() => {
    if (progressRef.current) {
      progressRef.current.style.transform = "scaleX(0)";
    }
    setActiveIndex(0);
  }, [project.slug]);

  const updateFromNativeScroll = useCallback(() => {
    if (pinnedInfo.current) return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    const progress = maxScroll > 0 ? viewport.scrollLeft / maxScroll : 0;
    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${progress})`;
    }

    const center = viewport.scrollLeft + viewport.clientWidth / 2;
    let closest = 0;
    let min = Infinity;
    framesRef.current.forEach((frame, index) => {
      if (!frame) return;
      const frameCenter = frame.offsetLeft + frame.offsetWidth / 2;
      const delta = Math.abs(frameCenter - center);
      if (delta < min) {
        min = delta;
        closest = index;
      }
    });
    setActiveIndex((prev) => (prev === closest ? prev : closest));
  }, []);

  const goToIndex = useCallback(
    (rawIndex: number) => {
      const index = clamp(rawIndex, 0, total - 1);
      const frame = framesRef.current[index];
      if (!frame) return;

      const pinned = pinnedInfo.current;
      if (pinned) {
        const distance = pinned.getDistance();
        if (distance > 0) {
          const targetX = clamp(
            frame.offsetLeft - (window.innerWidth - frame.offsetWidth) / 2,
            0,
            distance
          );
          const progress = targetX / distance;
          const top =
            pinned.trigger.start +
            progress * (pinned.trigger.end - pinned.trigger.start);
          window.scrollTo({
            top,
            behavior: reduce ? "auto" : "smooth",
          });
        }
        return;
      }

      const viewport = viewportRef.current;
      if (!viewport) return;
      const targetLeft = clamp(
        frame.offsetLeft - (viewport.clientWidth - frame.offsetWidth) / 2,
        0,
        Math.max(0, viewport.scrollWidth - viewport.clientWidth)
      );
      viewport.scrollTo({
        left: targetLeft,
        behavior: reduce ? "auto" : "smooth",
      });
    },
    [reduce, total]
  );

  const handleFrameFocus = useCallback(
    (index: number) => {
      const pinned = pinnedInfo.current;
      if (!pinned) return;
      const frame = framesRef.current[index];
      if (!frame) return;
      const distance = pinned.getDistance();
      if (distance <= 0) return;
      const targetX = clamp(
        frame.offsetLeft - (window.innerWidth - frame.offsetWidth) / 2,
        0,
        distance
      );
      const targetProgress = targetX / distance;
      const currentProgress = pinned.trigger.progress;
      if (Math.abs(targetProgress - currentProgress) > 0.06) {
        const top =
          pinned.trigger.start +
          targetProgress * (pinned.trigger.end - pinned.trigger.start);
        window.scrollTo({
          top,
          behavior: reduce ? "auto" : "smooth",
        });
      }
    },
    [reduce]
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const stepLightbox = useCallback(
    (direction: number) => {
      setLightboxIndex((current) => {
        if (current === null) return current;
        return (current + direction + total) % total;
      });
    },
    [total]
  );

  // Modal behavior: lock scroll, trap focus, keyboard navigation, restore focus.
  useEffect(() => {
    if (!isOpen) return;

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const raf = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(-1);
        return;
      }
      if (event.key === "Tab") {
        const overlay = overlayRef.current;
        if (!overlay) return;
        const focusable = Array.from(
          overlay.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          )
        ).filter(
          (element) =>
            element.getClientRects().length > 0 &&
            !element.hasAttribute("disabled")
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const current = document.activeElement;
        if (event.shiftKey) {
          if (current === first || !overlay.contains(current)) {
            event.preventDefault();
            last.focus();
          }
        } else if (current === last || !overlay.contains(current)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = previousOverflow;
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [isOpen, closeLightbox, stepLightbox]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === overlayRef.current) closeLightbox();
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby={`${project.slug}-gallery-title`}
      className={cn(
        "case-gallery relative overflow-x-clip border-t",
        borderClass
      )}
    >
      <div className="container-x pt-16 md:pt-24">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className={cn("text-label", mutedClass)}>
              Contact sheet — 連作
            </p>
            <TextReveal
              as="h2"
              id={`${project.slug}-gallery-title`}
              className="mt-5 font-serif text-title"
              lines={[
                "Contact sheet,",
                <>
                  <em className="italic">frame by frame.</em>
                </>,
              ]}
            />
          </div>
          <p
            className={cn(
              "max-w-xs text-sm leading-relaxed md:col-span-4 md:col-start-9 md:pb-2",
              mutedClass
            )}
          >
            Every frame in the case study, gathered as a reel. Scroll to travel
            the strip — click any frame to open it full size.
          </p>
        </div>
      </div>

      <div ref={pinRef} className="mt-10 md:mt-14">
        <div
          ref={viewportRef}
          className="gallery-viewport no-scrollbar overflow-x-auto overscroll-x-contain snap-x snap-mandatory"
          onScroll={updateFromNativeScroll}
        >
          <div
            ref={trackRef}
            className="relative flex w-max gap-5 px-5 pb-5 sm:gap-6 sm:px-8 lg:gap-8 lg:px-12"
          >
            {shots.map((shot, index) => (
              <button
                key={`${shot.src}-${index}`}
                ref={(node) => {
                  framesRef.current[index] = node;
                }}
                type="button"
                onClick={() => setLightboxIndex(index)}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) {
                    handleFrameFocus(index);
                  }
                }}
                data-cursor="view"
                data-cursor-label="View frame"
                aria-label={`Open frame ${index + 1} of ${total}: ${shot.caption}`}
                className="group block shrink-0 snap-center text-left focus-visible:outline-offset-4"
              >
                <span
                  className={cn(
                    "relative block aspect-[16/10] w-[82vw] overflow-hidden sm:w-[60vw] lg:w-[52vw] xl:w-[44vw]",
                    frameBgClass
                  )}
                >
                  <Image
                    src={shot.src}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 44vw, (min-width: 1024px) 52vw, (min-width: 640px) 60vw, 82vw"
                    className="object-cover object-top transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                  />
                  <span aria-hidden="true" className="plate-grain" />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span
                    className={cn(
                      "absolute left-4 top-4 inline-flex items-center gap-2 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em]",
                      chipClass
                    )}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: project.accent }}
                    />
                    {pad(index + 1)} / {pad(total)} —{" "}
                    {shot.label ?? "Frame"}
                  </span>
                  <span className="absolute bottom-4 right-4 hidden translate-y-2 items-center gap-2 bg-paper px-4 py-2.5 text-label text-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 lg:inline-flex">
                    Open frame
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </span>
                </span>
                <span className="mt-3 flex items-start justify-between gap-4">
                  <span
                    className={cn(
                      "max-w-[42ch] text-xs leading-relaxed",
                      mutedClass
                    )}
                  >
                    {shot.caption}
                  </span>
                  <span
                    className={cn(
                      "shrink-0 font-mono text-[10px] tracking-[0.2em]",
                      faintClass
                    )}
                  >
                    {shot.label ?? "Frame"}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="container-x mt-6 flex items-center justify-between gap-5">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => goToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous frame"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center border transition-colors duration-300",
                controlClass
              )}
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => goToIndex(activeIndex + 1)}
              disabled={activeIndex === total - 1}
              aria-label="Next frame"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center border transition-colors duration-300",
                controlClass
              )}
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <span
              className={cn("ml-2 font-mono text-[11px] tracking-[0.2em]", faintClass)}
              aria-hidden="true"
            >
              {pad(activeIndex + 1)} / {pad(total)}
            </span>
          </div>

          <div
            className={cn(
              "relative hidden h-px flex-1 max-w-xs overflow-hidden md:block",
              progressTrackClass
            )}
            aria-hidden="true"
          >
            <span
              ref={progressRef}
              className="gallery-progress block h-full w-full origin-left will-change-transform"
              style={{ backgroundColor: project.accent }}
            />
          </div>

          <span className={cn("hidden text-label md:block", faintClass)}>
            Scroll to travel · Click to open
          </span>
        </div>
      </div>

      <AnimatePresence>
        {activeShot && (
          <motion.div
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} contact sheet image viewer`}
            onClick={handleBackdropClick}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.32, ease: EASE.expo }}
            className="fixed inset-0 z-[100] flex flex-col bg-ink/95 text-paper backdrop-blur-sm"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
              <div className="inline-flex items-center gap-3 text-label text-mist/65">
                <span style={{ color: project.accent }}>{project.index}</span>
                <span className="hidden h-px w-8 bg-paper/20 sm:block" />
                <span>
                  {project.name} — Contact sheet
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-[11px] tracking-[0.2em] text-mist/65">
                  {lightboxIndex !== null ? pad(lightboxIndex + 1) : "01"} /{" "}
                  {pad(total)}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close image viewer"
                  className="inline-flex h-10 w-10 items-center justify-center border border-paper/20 text-paper transition-colors duration-300 hover:border-shu hover:bg-shu"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <div
              className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-14 lg:px-20"
              onClick={(event) => {
                if (event.target === event.currentTarget) closeLightbox();
              }}
            >
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label="Previous frame"
                className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center border border-paper/20 bg-ink/60 text-paper transition-colors duration-300 hover:border-shu hover:bg-shu sm:left-5"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <motion.figure
                key={lightboxIndex}
                initial={reduce ? false : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reduce ? 0 : 0.5, ease: EASE.expo }}
                className="relative h-full max-h-[76vh] w-full max-w-6xl"
              >
                <Image
                  src={activeShot.src}
                  alt={activeShot.alt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 1152px, 92vw"
                  className="object-contain object-top"
                />
              </motion.figure>

              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label="Next frame"
                className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center border border-paper/20 bg-ink/60 text-paper transition-colors duration-300 hover:border-shu hover:bg-shu sm:right-5"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex items-start justify-between gap-6 px-5 pb-5 pt-2 sm:px-8 lg:px-12">
              <p className="max-w-2xl text-sm leading-relaxed text-paper/80">
                {activeShot.caption}
              </p>
              <span className="hidden shrink-0 text-label text-mist/65 sm:block">
                {activeShot.label ?? "Frame"} — {project.name}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
