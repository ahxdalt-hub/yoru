import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CaseFacts } from "@/components/case/CaseFacts";
import { CaseGallery } from "@/components/case/CaseGallery";
import { CaseMedia } from "@/components/case/CaseMedia";
import { CasePager } from "@/components/case/CasePager";
import { VisitProject } from "@/components/case/VisitProject";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TransitionLink } from "@/components/transition/TransitionLink";
import type { Project } from "@/data/projects";

interface CaseProps {
  project: Project;
  previous: Project;
  next: Project;
}

const ventures = [
  {
    name: "VEYRA",
    note: "Client growth systems for independent businesses.",
    status: "In development",
  },
  {
    name: "PROSVENTA",
    note: "B2B prospect intelligence.",
    status: "In development",
    href: "/work/prosventa",
    preview: "/media/work/preview-prosventa.jpg",
  },
  {
    name: "PIXORA",
    note: "Local image enhancement, zero uploads.",
    status: "In development",
  },
  {
    name: "FOVEA",
    note: "Local AI image upscaling — live on its own domain.",
    status: "Live product",
    href: "/work/fovea",
    preview: "/media/work/preview-fovea.jpg",
  },
];

export function CaelmontCase({ project, previous, next }: CaseProps) {
  return (
    <article className="bg-ink text-paper">
      <header className="container-x pb-12 pt-28 md:pb-16 md:pt-36">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-label text-mist/65 transition-colors hover:text-paper"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          All work
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-4 text-label text-mist/65">
          <span style={{ color: project.accent }}>{project.index}</span>
          <span className="h-px w-10 bg-paper/20" />
          <span>{project.discipline}</span>
          <span className="ml-auto inline-flex items-center gap-2 border border-paper/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-mist/70">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: project.accent }}
            />
            {project.status}
          </span>
        </div>

        <h1
          aria-label={`${project.name} ${project.jp}`}
          className="mt-6 font-serif text-[clamp(4rem,15vw,13rem)] leading-[0.82] tracking-[-0.04em]"
        >
          <SplitText
            as="span"
            mode="chars"
            trigger="mount"
            delay={0.15}
            className="inline-block"
          >
            {project.name}
          </SplitText>
          <span
            aria-hidden="true"
            className="jp ml-2 align-top text-[0.17em] sm:ml-5"
            style={{ color: project.accent }}
          >
            {project.jp}
          </span>
        </h1>

        <div className="mt-9 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-serif text-subtitle italic text-paper/90">
              {project.statement}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist/75">
              {project.positioning}
            </p>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-label text-mist/65">Role</p>
            <p className="mt-2 text-sm text-paper/85">{project.role}</p>
          </div>
        </div>
      </header>

      <div className="container-x pb-16 md:pb-24">
        <CaseMedia
          src={project.preview}
          alt={project.shots[0].alt}
          ratio="aspect-[16/10] lg:aspect-[21/9]"
          sizes="100vw"
          priority
          caption="The CAELMONT homepage — one house, several ventures."
          label="Homepage"
        />
      </div>

      <div className="bg-paper text-ink">
        <section className="container-x py-20 md:py-28">
          <SectionHeading index="01" label="The company / 会社" tone="light" />
          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="font-serif text-title">
                One house, <em className="italic">several ventures.</em>
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink/70">
                {project.audience}
              </p>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <p className="font-serif text-2xl leading-snug tracking-tight sm:text-[1.75rem]">
                {project.overview[0]}
              </p>
              <p className="mt-6 text-sm leading-relaxed text-ink/70">
                {project.overview[1]}
              </p>
              <CaseFacts facts={project.facts} tone="light" className="mt-10" />
            </div>
          </div>
        </section>

        <section className="container-x pb-20 md:pb-28">
          <SectionHeading index="02" label="Objectives / 目的" tone="light" />
          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-serif text-title">Why it exists.</h2>
            </div>
            <ol className="border-b border-ink/15 md:col-span-7 md:col-start-6">
              {project.objectives.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <li className="grid grid-cols-12 gap-x-4 gap-y-2 border-t border-ink/15 py-6">
                    <span
                      className="col-span-2 font-mono text-[11px] tracking-[0.2em] sm:col-span-1"
                      style={{ color: project.accent }}
                    >
                      0{index + 1}
                    </span>
                    <h3 className="col-span-10 font-serif text-2xl tracking-tight sm:col-span-11 sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="col-span-10 col-start-3 text-sm leading-relaxed text-ink/65 sm:col-span-10 sm:col-start-2">
                      {item.text}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="container-x pb-20 md:pb-28">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <CaseMedia
                src="/media/work/caelmont/brands.jpg"
                alt={project.shots[1].alt}
                ratio="aspect-[16/10]"
                sizes="(min-width: 768px) 66vw, 100vw"
                caption={project.shots[1].caption}
                label="Brands"
                tone="light"
              />
            </div>
            <div className="md:col-span-4 md:pb-14">
              <CaseMedia
                src="/media/work/caelmont/venture.jpg"
                alt={project.shots[2].alt}
                ratio="aspect-[4/3]"
                sizes="(min-width: 768px) 32vw, 100vw"
                caption={project.shots[2].caption}
                label="Ventures"
                tone="light"
              />
            </div>
          </div>
        </section>

        <section className="container-x pb-20 md:pb-28">
          <SectionHeading index="03" label="Brand architecture / 構成" tone="light" />
          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-serif text-title">
                A family of <em className="italic">names.</em>
              </h2>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink/70">
                Each venture is developed separately, with its own product,
                audience and roadmap — framed by the company, not swallowed by
                it.
              </p>
            </div>

            <div className="md:col-span-7 md:col-start-6">
              <ul className="border-t border-ink/15">
                {ventures.map((venture, index) => {
                  const inner = (
                    <>
                      <span className="col-span-1 font-mono text-[11px] tracking-[0.2em] text-ink/65">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="col-span-7 font-serif text-3xl tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 sm:col-span-4 sm:text-4xl">
                        {venture.name}
                      </span>
                      <span className="col-span-7 col-start-2 text-xs leading-relaxed text-ink/60 sm:col-span-5 sm:col-start-6">
                        {venture.note}
                      </span>
                      <span className="col-span-4 flex items-center justify-end gap-2 text-[10px] uppercase tracking-[0.16em] text-ink/65 sm:col-span-2">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor: venture.href
                              ? project.accent
                              : "rgba(10,10,11,0.25)",
                          }}
                        />
                        {venture.status}
                      </span>
                    </>
                  );

                  return (
                    <li key={venture.name} className="border-b border-ink/15">
                      {venture.href ? (
                        <TransitionLink
                          href={venture.href}
                          transitionSrc={venture.preview}
                          transitionLabel={venture.name}
                          className="group grid grid-cols-12 items-center gap-x-4 gap-y-2 py-5"
                        >
                          {inner}
                        </TransitionLink>
                      ) : (
                        <div className="group grid grid-cols-12 items-center gap-x-4 gap-y-2 py-5">
                          {inner}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-ink/65">
                VEYRA and PIXORA are listed on the CAELMONT site as in
                development. PROSVENTA and FOVEA have their own YORU case
                studies.
              </p>
            </div>
          </div>
        </section>

        <section className="container-x pb-20 md:pb-28">
          <SectionHeading index="04" label="Visual direction / 視覚" tone="light" />
          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="font-serif text-title">
                Quiet, warm, <em className="italic">precise.</em>
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/70">
                The identity borrows from editorial publishing more than
                software marketing: clear hierarchy, honest typography and
                space for the work to speak.
              </p>
            </div>
            <div className="border-t border-ink/15 md:col-span-7">
              {project.designDirection.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <div className="grid grid-cols-12 gap-x-4 gap-y-2 border-b border-ink/15 py-6">
                    <span
                      className="col-span-2 font-mono text-[11px] tracking-[0.2em] sm:col-span-1"
                      style={{ color: project.accent }}
                    >
                      0{index + 1}
                    </span>
                    <h3 className="col-span-10 font-serif text-2xl tracking-tight sm:col-span-4 sm:text-[1.65rem]">
                      {item.title}
                    </h3>
                    <p className="col-span-10 col-start-3 text-sm leading-relaxed text-ink/65 sm:col-span-7 sm:col-start-6">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <CaseMedia
              src="/media/work/caelmont/philosophy.jpg"
              alt={project.shots[3].alt}
              ratio="aspect-[16/6] lg:aspect-[1440/505]"
              sizes="100vw"
              caption={project.shots[3].caption}
              label="Philosophy"
              tone="light"
            />
          </div>
        </section>

        <section className="container-x pb-20 md:pb-28">
          <SectionHeading index="05" label="Build / 実装" tone="light" />
          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="font-serif text-title">
                Made to hold <em className="italic">up.</em>
              </h2>
              <ul className="mt-8 space-y-2.5 border-t border-ink/15 pt-6">
                {project.tech.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-ink/70"
                  >
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full"
                      style={{ backgroundColor: project.accent }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              {project.development.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <div className="border-t border-ink/15 py-6">
                    <h3 className="font-serif text-2xl tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/65">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
              <div className="mt-8">
                <CaseMedia
                  src="/media/work/caelmont/approach.jpg"
                  alt={project.shots[4].alt}
                  ratio="aspect-[16/10]"
                  sizes="(min-width: 768px) 50vw, 100vw"
                  caption={project.shots[4].caption}
                  label="Approach"
                  tone="light"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="container-x pb-20 md:pb-28">
          <div className="grid gap-8 border-t border-ink/15 pt-10 md:grid-cols-12">
            <p className="text-label text-ink/65 md:col-span-3">
              06 — Reflection
            </p>
            <p className="font-serif text-3xl leading-tight tracking-tight sm:text-4xl md:col-span-8 md:col-start-5">
              {project.reflection}
            </p>
          </div>
        </section>

        <CaseGallery project={project} tone="light" />

        <section className="container-x pb-20 pt-16 md:pb-28 md:pt-24">
          <VisitProject project={project} tone="light" />
        </section>
      </div>

      <section className="bg-ink text-paper">
        <div className="container-x py-16 md:py-20">
          <SectionHeading index="07" label="Continue / 次" />
          <div className="mt-8">
            <CasePager previous={previous} next={next} />
          </div>
        </div>
      </section>
    </article>
  );
}
