import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { CaseFacts } from "@/components/case/CaseFacts";
import { CaseGallery } from "@/components/case/CaseGallery";
import { CaseMedia } from "@/components/case/CaseMedia";
import { CasePager } from "@/components/case/CasePager";
import { VisitProject } from "@/components/case/VisitProject";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Project } from "@/data/projects";

interface CaseProps {
  project: Project;
  previous: Project;
  next: Project;
}

const journey = [
  {
    step: "01",
    title: "Find",
    text: "Find companies and prospects that fit your target.",
  },
  {
    step: "02",
    title: "Enrich",
    text: "Fill in firmographics, roles and contact details.",
  },
  {
    step: "03",
    title: "Understand",
    text: "Go beyond the basics with company and prospect intelligence.",
  },
  {
    step: "04",
    title: "Prioritise",
    text: "Identify which opportunities deserve attention.",
  },
  {
    step: "05",
    title: "Act",
    text: "Turn the insight into a relevant next step.",
  },
];

const tiers = [
  { name: "Free", price: "$0", credits: "100 credits / month", note: "Discovery & organisation" },
  { name: "Starter", price: "$19", credits: "1,500 credits / month", note: "Enrichment & scoring" },
  { name: "Growth", price: "$49", credits: "5,000 credits / month", note: "Teams & automation" },
  { name: "Pro", price: "$99", credits: "15,000 credits / month", note: "High-volume outbound" },
];

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="border border-ink/10 bg-white p-2 shadow-[0_26px_70px_rgba(11,18,32,0.10)]">
      {children}
    </div>
  );
}

export function ProsventaCase({ project, previous, next }: CaseProps) {
  return (
    <article className="bg-[#f4f5f9] text-ink">
      <header className="grid-paper border-b border-ink/10">
        <div className="container-x pb-14 pt-28 md:pb-20 md:pt-36">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-label text-ink/60 transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            All work
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-label text-ink/65">
            <span style={{ color: project.accent }}>{project.index}</span>
            <span
              className="h-px w-10"
              style={{ backgroundColor: "rgba(11,18,32,0.18)" }}
            />
            <span>{project.discipline}</span>
            <span className="ml-auto inline-flex items-center gap-2 border border-ink/15 bg-white px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-ink/60">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: project.accent }}
              />
              {project.status}
            </span>
          </div>

          <h1
            aria-label="Find the prospects worth pursuing."
            className="mt-7 max-w-5xl font-sans text-[clamp(2.75rem,7.4vw,6.75rem)] font-semibold leading-[0.94] tracking-[-0.04em]"
          >
            <SplitText
              as="span"
              mode="words"
              trigger="mount"
              delay={0.15}
              className="inline-block"
            >
              {"Find the prospects "}
              <span style={{ color: project.accent }}>worth pursuing.</span>
            </SplitText>
          </h1>

          <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
                {project.positioning}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 bg-ink px-5 py-3 text-label text-paper transition-colors duration-300 hover:bg-shu"
                >
                  Visit Prosventa
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45"
                    strokeWidth={1.75}
                  />
                </a>
                <a
                  href="#overview"
                  className="link-underline text-label text-ink/65 transition-colors hover:text-ink"
                >
                  Read the case study
                </a>
              </div>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <p className="text-label text-ink/65">Role</p>
              <p className="mt-2 text-sm text-ink/75">{project.role}</p>
            </div>
          </div>

          <div className="mt-14">
            <Frame>
              <CaseMedia
                src={project.preview}
                alt={project.shots[0].alt}
                ratio="aspect-[16/10]"
                sizes="100vw"
                priority
                reveal={false}
                tone="light"
                caption="The Prosventa homepage — a product concept argued as a journey."
                label="Homepage"
              />
            </Frame>
          </div>

          <CaseFacts facts={project.facts} tone="light" className="mt-12" />
        </div>
      </header>

      <section id="overview" className="container-x py-20 md:py-28">
        <SectionHeading
          index="01"
          label="The concept / 構想"
          tone="light"
          accentColor={project.accent}
        />
        <div className="mt-8 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-sans text-[clamp(2.25rem,4.4vw,4rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
              Prospect information,{" "}
              <span style={{ color: project.accent }}>made obvious.</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink/65">
              {project.audience}
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-xl font-medium leading-relaxed tracking-tight sm:text-2xl">
              {project.overview[0]}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-ink/65">
              {project.overview[1]}
            </p>

            <ol className="mt-10 border-t border-ink/15">
              {project.objectives.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <li className="grid grid-cols-12 gap-x-4 gap-y-1 border-b border-ink/15 py-5">
                    <span
                      className="col-span-2 font-mono text-[11px] tracking-[0.2em] sm:col-span-1"
                      style={{ color: project.accent }}
                    >
                      0{index + 1}
                    </span>
                    <h3 className="col-span-10 text-lg font-semibold tracking-tight sm:col-span-11 sm:text-xl">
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
        </div>
      </section>

      <section className="grid-paper border-y border-ink/10">
        <div className="container-x py-20 md:py-28">
          <SectionHeading
            index="02"
            label="Product journey / 流れ"
            tone="light"
            accentColor={project.accent}
          />
          <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
            <h2 className="font-sans text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[0.96] tracking-[-0.035em] md:col-span-8">
              From prospect to{" "}
              <span style={{ color: project.accent }}>opportunity.</span>
            </h2>
            <p className="max-w-xs text-sm leading-relaxed text-ink/65 md:col-span-4 md:pb-2">
              Prosventa turns scattered prospect information into a clearer path
              from discovery to action.
            </p>
          </div>

          <ol className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {journey.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.05}>
                <li
                  className="border-t-2 pt-5"
                  style={{
                    borderTopColor:
                      index === 0 ? project.accent : "rgba(11,18,32,0.14)",
                  }}
                >
                  <span
                    className="font-mono text-[11px] tracking-[0.2em]"
                    style={{ color: project.accent }}
                  >
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">
                    {item.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>

          <div className="mt-14">
            <Frame>
              <CaseMedia
                src="/media/work/prosventa/journey.jpg"
                alt={project.shots[1].alt}
                ratio="aspect-[1440/835]"
                sizes="100vw"
                reveal={false}
                caption={project.shots[1].caption}
                label="Journey"
                tone="light"
              />
            </Frame>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <SectionHeading
          index="03"
          label="Features / 機能"
          tone="light"
          accentColor={project.accent}
        />
        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <h2 className="font-sans text-[clamp(2.25rem,4.6vw,4.25rem)] font-semibold leading-[0.97] tracking-[-0.035em] md:col-span-8">
            Practical prospecting,{" "}
            <span style={{ color: project.accent }}>backed by evidence.</span>
          </h2>
          <p className="max-w-xs text-sm leading-relaxed text-ink/65 md:col-span-4 md:pb-2">
            Everything Prosventa describes is built around one goal — helping a
            team understand which prospects deserve attention.
          </p>
        </div>

        <div className="mt-12 grid gap-px border border-ink/10 bg-ink/10 md:grid-cols-2">
          {project.experience.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.04} className="bg-white">
              <div className="h-full p-6 sm:p-8">
                <span
                  className="inline-flex h-7 w-7 items-center justify-center border"
                  style={{
                    borderColor: "rgba(47,91,211,0.3)",
                    color: project.accent,
                  }}
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/65">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14">
          <Frame>
            <CaseMedia
              src="/media/work/prosventa/features.jpg"
              alt={project.shots[2].alt}
              ratio="aspect-[1440/835]"
              sizes="100vw"
              reveal={false}
              caption={project.shots[2].caption}
              label="Features"
              tone="light"
            />
          </Frame>
        </div>
      </section>

      <section className="bg-white border-y border-ink/10">
        <div className="container-x py-20 md:py-28">
          <SectionHeading
            index="04"
            label="Product experience / 体験"
            tone="light"
            accentColor={project.accent}
          />
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <h2 className="font-sans text-[clamp(2.25rem,4.4vw,4rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
                See it{" "}
                <span style={{ color: project.accent }}>in motion.</span>
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/65">
                A sample workspace with illustrative company data shows
                discovery, enrichment, scoring and next-step recommendations
                directly on the page.
              </p>

              <div className="mt-8 border-t border-ink/15">
                {project.development.slice(0, 2).map((item, index) => (
                  <Reveal key={item.title} delay={index * 0.05}>
                    <div className="border-b border-ink/15 py-5">
                      <h3 className="text-lg font-semibold tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink/65">
                        {item.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div
                className="mt-7 border p-4"
                style={{ borderColor: "rgba(47,91,211,0.28)" }}
              >
                <p
                  className="text-label"
                  style={{ color: project.accent }}
                >
                  Honest stage
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  The Explore route currently shows an under-construction
                  notice, and every company in the workspace is illustrative
                  sample data.
                </p>
              </div>
            </div>

            <div className="md:col-span-7">
              <Frame>
                <CaseMedia
                  src="/media/work/prosventa/workspace.jpg"
                  alt={project.shots[3].alt}
                  ratio="aspect-[1440/835]"
                  sizes="(min-width: 768px) 56vw, 100vw"
                  reveal={false}
                  caption={project.shots[3].caption}
                  label="Sample workspace"
                  tone="light"
                />
              </Frame>
            </div>
          </div>
        </div>
      </section>

      <section className="grid-paper">
        <div className="container-x py-20 md:py-28">
          <SectionHeading
            index="05"
            label="Pricing / 料金"
            tone="light"
            accentColor={project.accent}
          />
          <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
            <h2 className="font-sans text-[clamp(2.25rem,4.6vw,4.25rem)] font-semibold leading-[0.97] tracking-[-0.035em] md:col-span-8">
              Simple, transparent{" "}
              <span style={{ color: project.accent }}>pricing.</span>
            </h2>
            <p className="max-w-xs text-sm leading-relaxed text-ink/65 md:col-span-4 md:pb-2">
              Start free with 100 credits. Upgrade for more capacity and
              intelligence features.
            </p>
          </div>

          <div className="mt-12 grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {tiers.map((tier) => (
              <div key={tier.name} className="bg-white p-6">
                <p className="text-label text-ink/65">{tier.name}</p>
                <p className="mt-4 font-sans text-4xl font-semibold tracking-tight">
                  {tier.price}
                  <span className="ml-1 text-xs font-normal tracking-normal text-ink/65">
                    / month
                  </span>
                </p>
                <p className="mt-2 text-sm text-ink/70">{tier.credits}</p>
                <p className="mt-5 border-t border-ink/10 pt-4 text-xs leading-relaxed text-ink/65">
                  {tier.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Frame>
              <CaseMedia
                src="/media/work/prosventa/pricing.jpg"
                alt={project.shots[4].alt}
                ratio="aspect-[1440/835]"
                sizes="100vw"
                reveal={false}
                caption={project.shots[4].caption}
                label="Pricing"
                tone="light"
              />
            </Frame>
          </div>
        </div>
      </section>

      <CaseGallery project={project} tone="light" />

      <section className="border-t border-ink/10">
        <div className="container-x py-20 md:py-28">
          <div className="grid gap-8 md:grid-cols-12">
            <p className="text-label text-ink/65 md:col-span-3">
              06 — Reflection
            </p>
            <p className="max-w-4xl font-sans text-2xl font-medium leading-snug tracking-tight sm:text-4xl md:col-span-8 md:col-start-5">
              {project.reflection}
            </p>
          </div>
          <div className="mt-14">
            <VisitProject project={project} tone="light" />
          </div>
        </div>
      </section>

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
