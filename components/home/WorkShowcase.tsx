"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { TextReveal } from "@/components/motion/TextReveal";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects, type Project } from "@/data/projects";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface PlateauLayout {
  media: string;
  text: string;
  aspect: string;
  sizes: string;
  feature?: boolean;
}

const layouts: PlateauLayout[] = [
  {
    media: "lg:col-span-8 lg:col-start-1",
    text: "lg:col-span-3 lg:col-start-10 lg:self-end",
    aspect: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 66vw, 100vw",
  },
  {
    media: "lg:col-span-8 lg:col-start-5 lg:row-start-1",
    text: "lg:col-span-3 lg:col-start-1 lg:row-start-1 lg:self-center",
    aspect: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 66vw, 100vw",
  },
  {
    media: "lg:col-span-7 lg:col-start-2",
    text: "lg:col-span-3 lg:col-start-10 lg:self-end",
    aspect: "aspect-[4/3]",
    sizes: "(min-width: 1024px) 58vw, 100vw",
  },
  {
    media: "lg:col-span-8 lg:col-start-5 lg:row-start-1",
    text: "lg:col-span-3 lg:col-start-1 lg:row-start-1 lg:self-center",
    aspect: "aspect-[16/10]",
    sizes: "(min-width: 1024px) 66vw, 100vw",
  },
  {
    media: "lg:col-span-12",
    text: "lg:col-span-12",
    aspect: "aspect-[16/10] sm:aspect-[16/8] lg:aspect-[21/9]",
    sizes: "(min-width: 1024px) 95vw, 100vw",
    feature: true,
  },
];

function ProjectMeta({
  project,
  feature = false,
}: {
  project: Project;
  feature?: boolean;
}) {
  return (
    <>
      <div className="flex items-center gap-3 text-label text-mist/65">
        <span
          className="font-mono"
          style={{ color: project.accent }}
        >
          {project.index}
        </span>
        <span className="h-px w-6 bg-paper/20" />
        <span>{project.discipline}</span>
      </div>

      <h3
        className={cn(
          "mt-3 font-serif tracking-tight",
          feature ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"
        )}
      >
        {project.name}
        <span className="jp ml-2 align-top text-base text-mist/65">
          {project.jp}
        </span>
      </h3>

      <p
        className={cn(
          "mt-3 leading-relaxed text-mist/75",
          feature ? "max-w-xl text-base" : "text-sm"
        )}
      >
        {project.summary}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
        <span className="inline-flex items-center gap-2 border border-paper/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-mist/70">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: project.accent }}
          />
          {project.status}
        </span>
        <span className="inline-flex items-center gap-1.5 text-label text-paper/80 transition-colors duration-300 group-hover:text-shu">
          Case study
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45"
            strokeWidth={1.5}
          />
        </span>
      </div>

      <span
        aria-hidden="true"
        className="mt-5 block h-px w-full origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
        style={{ backgroundColor: project.accent }}
      />
    </>
  );
}

function ProjectMedia({
  project,
  aspect,
  sizes,
}: {
  project: Project;
  aspect: string;
  sizes: string;
}) {
  const reduce = useReducedMotion();

  return (
    <figure
      data-transition-media
      className="relative overflow-hidden bg-ink-2"
    >
      <RevealFrame>
        <div className={cn("relative overflow-hidden bg-ink-2", aspect)}>
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 1.5, ease: EASE.expo }}
          >
            <Image
              src={project.preview}
              alt={`Screenshot of the ${project.name} website`}
              fill
              sizes={sizes}
              className="object-cover object-top transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <div className="absolute left-4 top-4 flex items-center gap-2 text-label text-paper [text-shadow:0_1px_10px_rgba(0,0,0,0.8)]">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: project.accent }}
            />
            <span>
              {project.index} / 05
            </span>
          </div>
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/85 [text-shadow:0_1px_10px_rgba(0,0,0,0.8)]">
              {project.domain}
            </span>
            <span className="hidden translate-y-3 items-center gap-2 bg-paper px-4 py-2.5 text-label text-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 lg:inline-flex">
              View case study
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </span>
          </div>
          <span
            aria-hidden="true"
            className="absolute inset-0 border border-transparent transition-colors duration-500 group-hover:border-paper/20"
          />
        </div>
      </RevealFrame>
    </figure>
  );
}

export function WorkShowcase() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative border-t border-paper/10"
    >
      <div className="container-x py-20 md:py-32">
        <Reveal>
          <SectionHeading index="02" label="Selected work / 作品" />
        </Reveal>

        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <TextReveal
            as="h2"
            id="work-title"
            className="font-serif text-display md:col-span-8"
            track={{ from: "0.012em", to: "-0.028em" }}
            lines={[
              "Five projects,",
              <>
                shown <em className="italic">as they are.</em>
              </>,
            ]}
          />
          <Reveal delay={0.1} className="md:col-span-4 md:pb-2">
            <p className="max-w-sm text-sm leading-relaxed text-mist/75">
              Each preview is a live capture of the real site. Every project
              opens into a full case study — what it is, what it does, and where
              it honestly stands.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-32">
          {projects.map((project, index) => {
            const layout = layouts[index] ?? layouts[0];

            if (layout.feature) {
              return (
                <TransitionLink
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  transitionSrc={project.preview}
                  transitionLabel={project.name}
                  data-cursor="view"
                  data-cursor-label={`Open ${project.name}`}
                  className="group block"
                >
                  <ProjectMedia
                    project={project}
                    aspect={layout.aspect}
                    sizes={layout.sizes}
                  />
                  <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end">
                    <Reveal className="lg:col-span-7">
                      <ProjectMeta project={project} feature />
                    </Reveal>
                    <Reveal
                      delay={0.1}
                      className="lg:col-span-4 lg:col-start-9"
                    >
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 lg:justify-end">
                        <span className="text-label text-mist/65">
                          {project.period}
                        </span>
                        <span className="inline-flex items-center gap-2 text-label text-paper/80 transition-colors duration-300 group-hover:text-shu">
                          Open case study
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45"
                            strokeWidth={1.75}
                          />
                        </span>
                      </div>
                    </Reveal>
                  </div>
                </TransitionLink>
              );
            }

            return (
              <TransitionLink
                key={project.slug}
                href={`/work/${project.slug}`}
                transitionSrc={project.preview}
                transitionLabel={project.name}
                data-cursor="view"
                data-cursor-label={`Open ${project.name}`}
                className="group grid gap-6 lg:grid-cols-12 lg:gap-8"
              >
                <div className={layout.media}>
                  <ProjectMedia
                    project={project}
                    aspect={layout.aspect}
                    sizes={layout.sizes}
                  />
                </div>
                <Reveal className={layout.text}>
                  <ProjectMeta project={project} />
                </Reveal>
              </TransitionLink>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-paper/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm text-mist/65">
            Five projects on the shelf — each one built and maintained
            independently.
          </p>
          <ActionLink href="/work">Visit the full archive</ActionLink>
        </div>
      </div>
    </section>
  );
}
