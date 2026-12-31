import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CaseFacts } from "@/components/case/CaseFacts";
import { CaseGallery } from "@/components/case/CaseGallery";
import { CaseMedia } from "@/components/case/CaseMedia";
import { CasePager } from "@/components/case/CasePager";
import { VisitProject } from "@/components/case/VisitProject";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { TextReveal } from "@/components/motion/TextReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Project } from "@/data/projects";

interface CaseProps {
  project: Project;
  previous: Project;
  next: Project;
}

const stats = [
  { value: "20", label: "Cold email templates" },
  { value: "10", label: "WhatsApp & LinkedIn scripts" },
  { value: "04", label: "Editable proposals" },
  { value: "04", label: "Step follow-up system" },
  { value: "01", label: "Lead tracker" },
  { value: "66", label: "Page handbook" },
];

const route = [
  {
    step: "01",
    title: "Research",
    text: "Pick one niche, list fifteen businesses from public sources.",
  },
  {
    step: "02",
    title: "First touch",
    text: "One specific observation, one clear, small ask.",
  },
  {
    step: "03",
    title: "Follow up",
    text: "Four scheduled nudges — timed, worded, never guesswork.",
  },
  {
    step: "04",
    title: "Proposal",
    text: "Ten fixed sections: scope, milestones, revisions, exclusions.",
  },
  {
    step: "05",
    title: "Signed",
    text: "The tracker flips to won. The sequence starts again.",
  },
];

export function ClientFlowCase({ project, previous, next }: CaseProps) {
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

        <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-end">
          <h1
            aria-label={`${project.name} ${project.jp}`}
            className="font-serif text-[clamp(3.4rem,12.5vw,11rem)] leading-[0.84] tracking-[-0.04em] md:col-span-8"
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
              className="jp ml-3 align-top text-[0.18em]"
              style={{ color: project.accent }}
            >
              {project.jp}
            </span>
          </h1>
          <div className="md:col-span-4 md:pb-3">
            <p className="font-serif text-subtitle italic text-paper/90">
              {project.statement}
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer noopener"
              className="link-underline mt-5 inline-flex items-center gap-2 text-label text-mist/70 transition-colors hover:text-shu"
            >
              {project.domain}
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-mist/75">
          {project.positioning}
        </p>
      </header>

      <div className="container-x pb-16 md:pb-24">
        <CaseMedia
          src={project.preview}
          alt={project.shots[0].alt}
          ratio="aspect-[16/10] lg:aspect-[21/9]"
          sizes="100vw"
          priority
          caption="The ClientFlow homepage — a single offer, argued clearly."
          label="Homepage"
        />
      </div>

      <section className="border-t border-paper/10">
        <div className="container-x py-20 md:py-28">
          <SectionHeading index="01" label="The product / 製品" />
          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <TextReveal
                as="h2"
                className="font-serif text-title"
                lines={[
                  "A kit that ends",
                  <>
                    the <em className="italic">cold month.</em>
                  </>,
                ]}
              />
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist/75">
                {project.audience}
              </p>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-mist/65">
                Role — {project.role}
              </p>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <p className="font-serif text-2xl leading-snug tracking-tight sm:text-[1.75rem]">
                {project.overview[0]}
              </p>
              <p className="mt-6 text-sm leading-relaxed text-mist/75">
                {project.overview[1]}
              </p>

              <ol className="mt-10 border-t border-paper/15">
                {project.objectives.map((item, index) => (
                  <Reveal key={item.title} delay={index * 0.05}>
                    <li className="grid grid-cols-12 gap-x-4 gap-y-2 border-b border-paper/15 py-5">
                      <span
                        className="col-span-2 font-mono text-[11px] tracking-[0.2em] sm:col-span-1"
                        style={{ color: project.accent }}
                      >
                        0{index + 1}
                      </span>
                      <h3 className="col-span-10 font-serif text-2xl tracking-tight sm:col-span-11">
                        {item.title}
                      </h3>
                      <p className="col-span-10 col-start-3 text-sm leading-relaxed text-mist/70 sm:col-span-10 sm:col-start-2">
                        {item.text}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
          <CaseFacts facts={project.facts} className="mt-14" />
        </div>
      </section>

      <section className="bg-paper text-ink">
        <div className="container-x py-20 md:py-28">
          <SectionHeading index="02" label="What's inside / 中身" tone="light" />
          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl font-serif text-title">
              Six files. <em className="italic">One job.</em>
            </h2>
            <p className="max-w-xs pb-2 text-sm leading-relaxed text-ink/65">
              Every file is written to be opened, edited and used today — no
              theory chapters.
            </p>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-px border border-ink/15 bg-ink/15 sm:grid-cols-3 lg:grid-cols-6">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.04} className="bg-paper">
                <div className="h-full p-5 sm:p-6">
                  <dt className="font-serif text-4xl leading-none tracking-tight sm:text-5xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-3 text-[10px] uppercase leading-relaxed tracking-[0.16em] text-ink/65">
                    {stat.label}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>

          <div className="mt-16 grid gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-6">
              <CaseMedia
                src="/media/work/clientflow/inside.jpg"
                alt={project.shots[1].alt}
                ratio="aspect-[1440/770]"
                sizes="(min-width: 768px) 50vw, 100vw"
                caption={project.shots[1].caption}
                label="What's inside"
                tone="light"
              />
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <ol className="border-t border-ink/15">
                {project.experience.slice(0, 4).map((item, index) => (
                  <Reveal key={item.title} delay={index * 0.04}>
                    <li className="border-b border-ink/15 py-5">
                      <div className="flex items-baseline gap-4">
                        <span
                          className="font-mono text-[11px] tracking-[0.2em]"
                          style={{ color: project.accent }}
                        >
                          0{index + 1}
                        </span>
                        <h3 className="font-serif text-xl tracking-tight sm:text-2xl">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2 pl-8 text-sm leading-relaxed text-ink/65">
                        {item.text}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ol>
              <p className="mt-4 text-xs leading-relaxed text-ink/65">
                Delivered as PDF, DOCX, XLSX and Markdown — the handbook is a
                designed 66-page PDF; templates and tracker stay editable.
              </p>
            </div>
          </div>

          <div className="mt-14">
            <CaseMedia
              src="/media/work/clientflow/files.jpg"
              alt={project.shots[2].alt}
              ratio="aspect-[1440/770]"
              sizes="100vw"
              caption={project.shots[2].caption}
              label="The six files"
              tone="light"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-paper/10">
        <div className="container-x py-20 md:py-28">
          <SectionHeading index="03" label="The route / 流れ" />
          <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
            <h2 className="font-serif text-title md:col-span-7">
              Five stages, <em className="italic">one sequence.</em>
            </h2>
            <p className="max-w-xs text-sm leading-relaxed text-mist/70 md:col-span-4 md:col-start-9 md:pb-2">
              The kit is organised around the only job that matters: taking a
              stranger from “who are you?” to a signed scope.
            </p>
          </div>

          <ol className="mt-14 grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-5">
            {route.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.05} className="bg-ink">
                <li className="flex h-full flex-col p-6">
                  <span
                    className="font-mono text-[11px] tracking-[0.2em]"
                    style={{ color: project.accent }}
                  >
                    {item.step}
                  </span>
                  <h3 className="mt-6 font-serif text-2xl tracking-tight sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist/70">
                    {item.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-paper/10">
        <div className="container-x py-20 md:py-28">
          <SectionHeading index="04" label="Design & build / 設計" />
          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <CaseMedia
                src="/media/work/clientflow/sample.jpg"
                alt={project.shots[3].alt}
                ratio="aspect-[1440/830]"
                sizes="(min-width: 768px) 50vw, 100vw"
                caption={project.shots[3].caption}
                label="Free sample"
              />
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <h2 className="font-serif text-title">
                Proof before <em className="italic">purchase.</em>
              </h2>
              <div className="mt-8 border-t border-paper/15">
                {project.designDirection.map((item, index) => (
                  <Reveal key={item.title} delay={index * 0.05}>
                    <div className="border-b border-paper/15 py-5">
                      <h3 className="font-serif text-2xl tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-mist/70">
                        {item.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <div className="mt-8 border-t border-paper/15 pt-6">
                <h3 className="text-label text-mist/65">
                  Verified implementation
                </h3>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {project.tech.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-mist/75"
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
            </div>
          </div>
        </div>
      </section>

      <CaseGallery project={project} />

      <section className="border-t border-paper/10">
        <div className="container-x py-20 md:py-28">
          <div className="grid gap-8 md:grid-cols-12">
            <p className="text-label text-mist/65 md:col-span-3">
              05 — Reflection
            </p>
            <p className="font-serif text-3xl leading-tight tracking-tight sm:text-4xl md:col-span-8 md:col-start-5">
              {project.reflection}
            </p>
          </div>
          <div className="mt-14">
            <VisitProject project={project} />
          </div>
        </div>
      </section>

      <section className="border-t border-paper/10">
        <div className="container-x py-16 md:py-20">
          <SectionHeading index="06" label="Continue / 次" />
          <div className="mt-8">
            <CasePager previous={previous} next={next} />
          </div>
        </div>
      </section>
    </article>
  );
}
