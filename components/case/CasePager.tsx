import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TransitionLink } from "@/components/transition/TransitionLink";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

function PagerCard({
  project,
  direction,
}: {
  project: Project;
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";

  return (
    <TransitionLink
      href={`/work/${project.slug}`}
      transitionSrc={project.preview}
      transitionLabel={project.name}
      data-cursor="view"
      data-cursor-label={`Open ${project.name}`}
      className="group relative block overflow-hidden bg-ink-2 text-paper focus-visible:outline-offset-4"
    >
      <div
        data-transition-media
        className="relative aspect-[16/9] overflow-hidden"
      >
        <Image
          src={project.preview}
          alt=""
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-top opacity-40 grayscale transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:opacity-70 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
          <span className="text-label text-mist/70">
            {isNext ? "Next project" : "Previous project"} — {project.index}
          </span>
          <div
            className={cn(
              "mt-3 flex items-end justify-between gap-4",
              isNext && "md:flex-row-reverse"
            )}
          >
            <span className="font-serif text-3xl leading-none tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 sm:text-5xl">
              {project.name}
              <span className="jp ml-2 align-top text-base text-shu sm:text-xl">
                {project.jp}
              </span>
            </span>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-paper/20 transition-colors duration-300 group-hover:border-shu group-hover:bg-shu">
              {isNext ? (
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              )}
            </span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist/70">
            {project.summary}
          </p>
        </div>
      </div>
    </TransitionLink>
  );
}

export function CasePager({
  previous,
  next,
}: {
  previous: Project;
  next: Project;
}) {
  return (
    <nav
      aria-label="Project navigation"
      className="grid gap-px overflow-hidden bg-paper/15 md:grid-cols-2"
    >
      <PagerCard project={previous} direction="previous" />
      <PagerCard project={next} direction="next" />
    </nav>
  );
}
