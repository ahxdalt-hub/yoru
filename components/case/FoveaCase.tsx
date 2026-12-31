import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { BeforeAfter } from "@/components/case/BeforeAfter";
import { CaseFacts } from "@/components/case/CaseFacts";
import { CaseGallery } from "@/components/case/CaseGallery";
import { CaseMedia } from "@/components/case/CaseMedia";
import { CasePager } from "@/components/case/CasePager";
import { VisitProject } from "@/components/case/VisitProject";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Project } from "@/data/projects";

interface CaseProps {
  project: Project;
  previous: Project;
  next: Project;
}

const workflow = [
  { step: "01", title: "Import", text: "Drag photos in or pick them — JPEG, PNG and WebP." },
  { step: "02", title: "Choose", text: "Pick 2× or 4× and a mode: Standard, Natural or Detail." },
  { step: "03", title: "Enhance", text: "The AI model runs locally. Nothing is uploaded." },
  { step: "04", title: "Compare", text: "Slide between original and result before you commit." },
  { step: "05", title: "Export", text: "Save as PNG, JPEG or WebP at the quality you want." },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    meta: "no time limit",
    points: [
      "Standard mode at 2×",
      "Batch, history and all export formats",
      "GPU acceleration with CPU fallback",
      "10 enhancements a calendar month",
    ],
  },
  {
    name: "Fovea Pro",
    price: "$49",
    meta: "one-time · 1 machine",
    featured: true,
    points: [
      "4× upscaling, Natural and Detail modes",
      "No monthly cap",
      "Signed offline key, verified locally",
      "Cleared for commercial work",
    ],
  },
  {
    name: "Fovea Studio",
    price: "$129",
    meta: "one-time · up to 5 machines",
    points: [
      "Everything in Pro, across 5 machines",
      "Engine controls — CPU path, all cores",
      "Written for distributing around a team",
      "Re-issued keys as machines change",
    ],
  },
];

export function FoveaCase({ project, previous, next }: CaseProps) {
  return (
    <article className="bg-[#060d0c] text-paper">
      <header className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(15,138,106,0.24),transparent_72%)]"
        />

        <div className="container-x relative pb-12 pt-28 md:pb-16 md:pt-36">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-label text-mist/65 transition-colors hover:text-paper"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            All work
          </Link>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 text-label text-mist/65">
            <span style={{ color: project.accent }}>{project.index}</span>
            <span className="h-px w-10 bg-paper/20" />
            <span>{project.discipline}</span>
            <span className="inline-flex items-center gap-2 border border-paper/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-mist/70">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: project.accent }}
              />
              {project.status}
            </span>
          </div>

          <TextReveal
            as="h1"
            className="mx-auto mt-7 max-w-5xl text-center font-serif text-[clamp(2.75rem,7.4vw,6.5rem)] leading-[0.94] tracking-[-0.035em]"
            track={{ from: "0.02em", to: "-0.035em" }}
            lines={[
              "Enhance and upscale images",
              <>
                on your{" "}
                <em className="italic" style={{ color: project.accent }}>
                  own computer.
                </em>
              </>,
            ]}
          />

          <p className="mx-auto mt-7 max-w-2xl text-center text-sm leading-relaxed text-mist/75 sm:text-base">
            {project.positioning}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2 bg-paper px-6 py-3.5 text-label text-ink transition-colors duration-300 hover:bg-shu hover:text-paper"
            >
              Visit Fovea
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45"
                strokeWidth={1.75}
              />
            </a>
            <a
              href="#compare"
              className="link-underline text-label text-mist/70 transition-colors hover:text-paper"
            >
              See the comparison
            </a>
          </div>

          <p className="mt-10 text-center text-xs text-mist/65">
            Role — {project.role}
          </p>

          <div className="mt-10">
            <BeforeAfter
              beforeSrc="/media/work/fovea/coast-before.jpg"
              afterSrc="/media/work/fovea/coast-after.jpg"
              beforeAlt="Original coastal photograph, the small input given to Fovea"
              afterAlt="The same coastal photograph enhanced and upscaled 4× by Fovea"
              ratio="aspect-[16/9]"
              caption="Genuine 4× output from Fovea's bundled model — drag to compare."
            />
          </div>

          <CaseFacts facts={project.facts} className="mt-12" />
        </div>
      </header>

      <section className="border-t border-paper/10">
        <div className="container-x py-20 md:py-28">
          <SectionHeading
            index="01"
            label="The product / 製品"
            accentColor={project.accent}
          />
          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <TextReveal
                as="h2"
                className="font-serif text-title"
                lines={[
                  "A real model,",
                  <>
                    doing <em className="italic">real reconstruction.</em>
                  </>,
                ]}
              />
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist/70">
                {project.audience}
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
                    <li className="grid grid-cols-12 gap-x-4 gap-y-1 border-b border-paper/15 py-5">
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
        </div>
      </section>

      <section className="border-t border-paper/10">
        <div className="container-x py-20 md:py-28">
          <SectionHeading
            index="02"
            label="How it works / 手順"
            accentColor={project.accent}
          />
          <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
            <h2 className="font-serif text-title md:col-span-7">
              Five steps, <em className="italic">start to finish.</em>
            </h2>
            <p className="max-w-xs text-sm leading-relaxed text-mist/70 md:col-span-4 md:col-start-9 md:pb-2">
              Import, choose an enhancement, run it locally, compare, and export
              — the whole workflow stays on your machine.
            </p>
          </div>

          <ol className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.05}>
                <li
                  className="border-t-2 pt-5"
                  style={{
                    borderTopColor:
                      index === 0 ? project.accent : "rgba(241,237,228,0.14)",
                  }}
                >
                  <span
                    className="font-mono text-[11px] tracking-[0.2em]"
                    style={{ color: project.accent }}
                  >
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist/70">
                    {item.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>

          <div className="mt-16 grid gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-8">
              <CaseMedia
                src="/media/work/fovea/results.jpg"
                alt={project.shots[1].alt}
                ratio="aspect-[1440/835]"
                sizes="(min-width: 768px) 66vw, 100vw"
                caption={project.shots[1].caption}
                label="Results"
              />
            </div>
            <div className="md:col-span-4 md:pt-10">
              <CaseMedia
                src="/media/work/fovea/product.jpg"
                alt={project.shots[3].alt}
                ratio="aspect-[4/3]"
                sizes="(min-width: 768px) 32vw, 100vw"
                caption={project.shots[3].caption}
                label="Product page"
              />
            </div>
          </div>

          <div className="mt-16 grid gap-px bg-paper/10 md:grid-cols-2">
            {project.experience.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04} className="bg-[#060d0c]">
                <div className="h-full p-6 sm:p-8">
                  <span
                    className="inline-flex h-7 w-7 items-center justify-center border"
                    style={{
                      borderColor: "rgba(15,138,106,0.4)",
                      color: project.accent,
                    }}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-5 font-serif text-2xl tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-mist/70">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="compare" className="border-t border-paper/10">
        <div className="container-x py-20 md:py-28">
          <SectionHeading
            index="03"
            label="Real results / 結果"
            accentColor={project.accent}
          />
          <div className="mt-8 mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-title">
              Judge it with your <em className="italic">own eyes.</em>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-mist/70">
              These are genuine Fovea outputs — a small photo on the left, the
              same image after a real 4× enhancement run on the right.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-5xl">
            <BeforeAfter
              beforeSrc="/media/work/fovea/face-before.jpg"
              afterSrc="/media/work/fovea/face-after.jpg"
              beforeAlt="Original portrait, the small input given to Fovea"
              afterAlt="The portrait enhanced and upscaled 4× by Fovea in Natural mode"
              ratio="aspect-[3/2]"
              caption="Portrait — 4× enhancement in Natural mode."
            />
          </div>
        </div>
      </section>

      <section className="border-t border-paper/10">
        <div className="container-x py-20 md:py-28">
          <SectionHeading
            index="04"
            label="Privacy by design / 設計"
            accentColor={project.accent}
          />
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <h2 className="font-serif text-title">
                Your images never <em className="italic">leave your computer.</em>
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist/75">
                Not a policy promise — a fact of how the software is built. No
                upload path, no account, no analytics beacon. License activation
                is verified on the machine, and the free plan reports only a
                monthly count under a hashed install id.
              </p>

              <div className="mt-8 inline-flex items-baseline gap-4 border border-paper/15 px-5 py-4">
                <span
                  className="font-serif text-5xl leading-none"
                  style={{ color: project.accent }}
                >
                  0
                </span>
                <span className="max-w-[15rem] text-xs leading-relaxed text-mist/65">
                  image bytes sent while enhancing runs on your hardware only.
                </span>
              </div>

              <ul className="mt-8 space-y-2.5 border-t border-paper/15 pt-6">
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

            <div className="md:col-span-7">
              <CaseMedia
                src="/media/work/fovea/privacy.jpg"
                alt={project.shots[2].alt}
                ratio="aspect-[1440/835]"
                sizes="(min-width: 768px) 56vw, 100vw"
                caption={project.shots[2].caption}
                label="Privacy"
              />
              <div className="mt-10 border-t border-paper/15">
                {project.development.map((item, index) => (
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
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-paper/10 bg-[#08120f]">
        <div className="container-x py-20 md:py-28">
          <SectionHeading
            index="05"
            label="Pricing / 料金"
            accentColor={project.accent}
          />
          <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
            <h2 className="font-serif text-title md:col-span-7">
              One-time price. <em className="italic">Yours to keep.</em>
            </h2>
            <p className="max-w-xs text-sm leading-relaxed text-mist/70 md:col-span-4 md:col-start-9 md:pb-2">
              The app is free to run and never metered. A licence covers
              machines and commercial use — never monthly rent.
            </p>
          </div>

          <div className="mt-12 grid gap-px bg-paper/10 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={
                  plan.featured
                    ? "flex flex-col bg-[#0c1b17] p-6 sm:p-8"
                    : "flex flex-col bg-[#060d0c] p-6 sm:p-8"
                }
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-2xl tracking-tight">
                    {plan.name}
                  </h3>
                  {plan.featured && (
                    <span
                      className="text-[10px] uppercase tracking-[0.16em]"
                      style={{ color: project.accent }}
                    >
                      One machine
                    </span>
                  )}
                </div>
                <p className="mt-5 font-serif text-5xl leading-none tracking-tight">
                  {plan.price}
                  <span className="ml-2 font-sans text-xs tracking-normal text-mist/65">
                    {plan.meta}
                  </span>
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-paper/15 pt-5">
                  {plan.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-mist/75"
                    >
                      <Check
                        className="mt-1 h-3.5 w-3.5 shrink-0"
                        strokeWidth={2}
                        style={{ color: project.accent }}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-mist/65">
            Prices shown are introductory, as stated on the live site.
            Licensing is offline and verified on the machine.
          </p>

          <div className="mt-12">
            <CaseMedia
              src="/media/work/fovea/pricing.jpg"
              alt={project.shots[4].alt}
              ratio="aspect-[1440/835]"
              sizes="100vw"
              caption={project.shots[4].caption}
              label="Pricing"
            />
          </div>
        </div>
      </section>

      <CaseGallery project={project} />

      <section className="border-t border-paper/10">
        <div className="container-x py-20 md:py-28">
          <div className="grid gap-8 md:grid-cols-12">
            <p className="text-label text-mist/65 md:col-span-3">
              06 — Reflection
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
          <SectionHeading
            index="07"
            label="Continue / 次"
            accentColor={project.accent}
          />
          <div className="mt-8">
            <CasePager previous={previous} next={next} />
          </div>
        </div>
      </section>
    </article>
  );
}
