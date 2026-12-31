"use client";

import Image from "next/image";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { projects } from "@/data/projects";

export function WorkIndex() {
  const [active, setActive] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 180, damping: 22, mass: 0.4 });

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    x.set(event.clientX);
    y.set(event.clientY);
  }

  const activeProject = projects.find((project) => project.slug === active);

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={() => setActive(null)}
      className="relative"
    >
      <ul className="border-t border-paper/15">
        {projects.map((project) => (
          <li key={project.slug} className="border-b border-paper/15">
            <TransitionLink
              href={`/work/${project.slug}`}
              transitionSrc={project.preview}
              transitionLabel={project.name}
              data-cursor="hover"
              onPointerEnter={() => setActive(project.slug)}
              onFocus={() => setActive(project.slug)}
              onBlur={() => setActive(null)}
              className="group relative grid grid-cols-12 items-center gap-3 px-1 py-6 focus-visible:outline-offset-4 sm:gap-4 sm:py-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
              />

              <span className="relative z-10 col-span-2 font-mono text-[11px] tracking-[0.2em] text-mist/65 transition-colors group-hover:text-shu sm:col-span-1">
                {project.index}
              </span>

              <span className="relative z-10 col-span-8 flex flex-wrap items-baseline gap-x-3 sm:col-span-5">
                <span className="font-serif text-3xl leading-none tracking-tight transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:text-ink sm:text-5xl">
                  {project.name}
                </span>
                <span className="jp text-base leading-none text-mist/65 transition-colors group-hover:text-ink/60 sm:text-lg">
                  {project.jp}
                </span>
              </span>

              <span className="relative z-10 hidden text-xs tracking-wide text-mist/70 transition-colors group-hover:text-ink/65 md:col-span-3 md:block">
                {project.discipline}
              </span>

              <span className="relative z-10 col-span-3 hidden text-right text-[11px] uppercase tracking-[0.16em] text-mist/65 transition-colors group-hover:text-ink/65 sm:col-span-2 sm:block">
                {project.status}
              </span>

              <span className="relative z-10 col-span-2 flex justify-end sm:col-span-1">
                <ArrowUpRight
                  className="h-5 w-5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:text-ink"
                  strokeWidth={1.25}
                />
              </span>
            </TransitionLink>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {activeProject && !reduce && (
          <motion.div
            key={activeProject.slug}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            style={{ x: springX, y: springY }}
            className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block"
          >
            <div className="-translate-x-1/2 -translate-y-1/2">
              <div className="relative h-[230px] w-[340px] overflow-hidden border border-paper/15 bg-ink-2 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                <Image
                  src={activeProject.cover}
                  alt=""
                  fill
                  sizes="340px"
                  className="object-cover"
                />
                <span aria-hidden="true" className="plate-grain" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.2em] text-paper [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]">
                  {activeProject.name} — {activeProject.jp}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px"
                  style={{ backgroundColor: activeProject.accent }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
