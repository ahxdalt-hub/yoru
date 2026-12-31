"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { Seal } from "@/components/brand/Seal";
import { ActionLink } from "@/components/ui/ActionLink";
import { gsap, MOTION_QUERIES } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { filmClips } from "@/lib/media";
import { heroVideoCredit } from "@/data/home";

const headline: React.ReactNode[] = [
  "MAKE THINGS",
  "WORTH THE",
  <em key="night" className="italic text-shu">
    NIGHT.
  </em>,
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    const content = contentRef.current;
    if (!section || !media || !content) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_QUERIES.desktop, () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      timeline
        .to(media, { scale: 1.14, yPercent: 7, ease: "none" }, 0)
        .to(content, { yPercent: -8, opacity: 0.18, ease: "none" }, 0);
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div ref={mediaRef} className="absolute inset-0 will-change-transform">
          <CinematicVideo
            clip={filmClips.hero}
            priority
            videoClassName="grayscale contrast-[1.08] brightness-[0.76]"
          />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_30%_38%,transparent_0%,rgba(10,10,11,0.3)_52%,rgba(10,10,11,0.9)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
        <span className="plate-grain" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-10 hidden border border-paper/10 sm:block md:inset-5"
      />

      <div
        ref={contentRef}
        className="container-x relative z-20 flex flex-1 flex-col pb-7 pt-24 will-change-transform md:pb-10 md:pt-32"
      >
        <div className="flex items-start justify-between gap-6">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE.expo, delay: 0.1 }}
            className="flex items-center gap-3 text-label text-paper/75"
          >
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-shu" />
            <span>Independent practice</span>
            <span className="hidden h-px w-8 bg-paper/30 sm:block" />
            <span className="hidden text-mist/70 sm:block">
              Portfolio &amp; field notes
            </span>
          </motion.div>
          <motion.span
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="jp vertical-jp hidden text-sm tracking-[0.4em] text-paper/60 md:block"
          >
            夜の仕事
          </motion.span>
        </div>

        <div className="mt-auto pt-16">
          <h1
            id="hero-title"
            aria-label="Make things worth the night."
            className="font-serif text-[clamp(2.95rem,11vw,10.75rem)] leading-[0.85] tracking-[-0.035em] text-paper"
          >
            {headline.map((line, index) => (
              <span key={index} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block will-change-transform"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 1.05,
                    ease: EASE.expo,
                    delay: 0.16 + index * 0.09,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-12 md:items-end">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE.expo, delay: 0.55 }}
              className="md:col-span-6"
            >
              <p className="max-w-md text-sm leading-relaxed text-paper/80 sm:text-base">
                YORU is the independent practice of one maker — software
                products, brands and digital experiences, built carefully and
                shipped after dark.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
                <ActionLink href="#work" variant="solid">
                  Selected work
                </ActionLink>
                <ActionLink href="/about">About the practice</ActionLink>
              </div>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE.expo, delay: 0.7 }}
              className="hidden items-end justify-end gap-5 md:col-span-4 md:col-start-9 md:flex"
            >
              <div className="text-right">
                <p className="text-label text-paper/60">YORU — 夜</p>
                <p className="mt-2 font-serif text-2xl leading-none tracking-tight text-paper/90">
                  Night, kept for making.
                </p>
              </div>
              <Seal className="h-11 w-11 text-xl" />
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.85 }}
            className="mt-10 flex items-center justify-between gap-6 border-t border-paper/15 pt-5 text-label text-paper/60"
          >
            <a
              href="#intro"
              className="group inline-flex items-center gap-3 transition-colors hover:text-paper"
            >
              <span className="relative flex h-8 w-4 items-center justify-center overflow-hidden">
                <span className="scroll-cue absolute h-full w-px bg-shu" />
              </span>
              <span>Scroll to explore</span>
            </a>
            <span className="hidden text-mist/65 sm:block">
              01 — 05 selected projects
            </span>
            <span className="hidden text-right text-mist/65 md:block">
              Footage — {heroVideoCredit.title} / {heroVideoCredit.source}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
