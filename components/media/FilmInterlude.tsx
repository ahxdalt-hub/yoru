"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { SplitText } from "@/components/motion/SplitText";
import { gsap, MOTION_QUERIES } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { filmClips } from "@/lib/media";

export function FilmInterlude() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const barTopRef = useRef<HTMLDivElement>(null);
  const barBottomRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    const content = contentRef.current;
    const barTop = barTopRef.current;
    const barBottom = barBottomRef.current;
    if (!section || !media || !content || !barTop || !barBottom) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_QUERIES.desktop, () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      timeline
        .fromTo(
          media,
          { scale: 1.18, yPercent: -4 },
          { scale: 1.02, yPercent: 4, ease: "none" },
          0
        )
        .fromTo(
          content,
          { yPercent: 7 },
          { yPercent: -7, ease: "none" },
          0
        )
        .fromTo(
          [barTop, barBottom],
          { scaleY: 1.55 },
          { scaleY: 0.55, ease: "none" },
          0
        );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="interlude"
      aria-labelledby="interlude-title"
      className="relative isolate flex h-[88svh] min-h-[560px] max-h-[1000px] overflow-hidden bg-ink"
    >
      <div
        ref={mediaRef}
        className="absolute inset-0 -z-20 will-change-transform"
      >
        <CinematicVideo
          clip={filmClips.clouds}
          videoClassName="grayscale contrast-[1.08] brightness-[0.62]"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_100%_at_50%_45%,transparent_25%,rgba(10,10,11,0.55)_70%,rgba(10,10,11,0.94)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/25 to-ink/55"
      />
      <span aria-hidden="true" className="plate-grain -z-10" />

      <div
        ref={barTopRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[8vh] origin-top bg-ink md:h-[11vh]"
      />
      <div
        ref={barBottomRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[8vh] origin-bottom bg-ink md:h-[11vh]"
      />

      <span
        aria-hidden="true"
        className="jp vertical-jp absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 text-sm tracking-[0.5em] text-paper/50 md:block lg:right-8"
      >
        夜の空
      </span>

      <div
        ref={contentRef}
        className="container-x relative z-20 flex h-full flex-col justify-between pb-12 pt-12 md:pb-16 md:pt-16"
      >
        <div className="flex items-start justify-between gap-4 text-label text-paper/70">
          <span className="inline-flex items-center gap-3">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-shu" />
            Interlude — 夜の空
          </span>
          <span className="hidden text-mist/65 sm:block">
            Film 01 — Clouds over the city
          </span>
        </div>

        <div className="my-auto max-w-5xl py-10">
          <p className="text-label text-paper/60">After dark</p>
          <SplitText
            as="h2"
            id="interlude-title"
            mode="words"
            className="mt-5 font-serif text-[clamp(2.8rem,8vw,7.75rem)] leading-[0.9] tracking-[-0.035em] text-paper"
            ariaLabel="The city sleeps. The work begins."
          >
            The city sleeps.{" "}
            <em className="italic text-shu">The work begins.</em>
          </SplitText>

          {!reduce ? (
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.9, delay: 0.28, ease: EASE.expo }}
              className="mt-7 max-w-md text-sm leading-relaxed text-paper/80 sm:text-base"
            >
              Between midnight and morning the noise drops away — and the work
              that matters is made in the quiet. This is where YORU keeps its
              hours.
            </motion.p>
          ) : (
            <p className="mt-7 max-w-md text-sm leading-relaxed text-paper/80 sm:text-base">
              Between midnight and morning the noise drops away — and the work
              that matters is made in the quiet. This is where YORU keeps its
              hours.
            </p>
          )}
        </div>

        <div className="flex items-end justify-between gap-6 border-t border-paper/15 pt-5 text-label text-paper/65">
          <span>Fig. 03 — Clouds over the apartment blocks</span>
          <span className="hidden text-right text-mist/65 sm:block">
            Footage — Clouds behind an apartment building / Mixkit
          </span>
        </div>
      </div>
    </section>
  );
}
