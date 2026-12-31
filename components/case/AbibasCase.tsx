import Link from "next/link";
import { ArrowLeft } from "lucide-react";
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

const palette = [
  { name: "Masala maroon", color: "#7d1f1a" },
  { name: "Warm cream", color: "#f1ede4" },
  { name: "Pepper ink", color: "#1b1714" },
];

const notes = [
  "Aromatic",
  "Rich",
  "Bold",
  "Balanced",
  "Warm",
  "Authentic-inspired",
];

export function AbibasCase({ project, previous, next }: CaseProps) {
  return (
    <article className="bg-paper text-ink">
      <header className="container-x pb-12 pt-28 md:pb-16 md:pt-36">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-label text-ink/60 transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          All work
        </Link>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-y border-ink/15 py-3 text-label text-ink/65">
          <span
            className="inline-flex items-center gap-2"
            style={{ color: project.accent }}
          >
            {project.index} — {project.discipline}
          </span>
          <span className="hidden sm:block">
            A fictional brand · design prototype
          </span>
          <span>{project.status}</span>
        </div>

        <h1
          aria-label={`${project.name} ${project.jp}`}
          className="mt-8 font-serif text-[clamp(4rem,15vw,13rem)] leading-[0.82] tracking-[-0.04em]"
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
            className="jp ml-2 align-top text-[0.16em] sm:ml-5"
            style={{ color: project.accent }}
          >
            {project.jp}
          </span>
        </h1>

        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p
              className="font-serif text-subtitle italic"
              style={{ color: project.accent }}
            >
              {project.statement}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/70">
              {project.positioning}
            </p>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-label text-ink/65">Role</p>
            <p className="mt-2 text-sm text-ink/75">{project.role}</p>
          </div>
        </div>
      </header>

      <div className="container-x pb-16 md:pb-24">
        <CaseMedia
          src={project.preview}
          alt={project.shots[0].alt}
          ratio="aspect-[16/10] lg:aspect-[16/8]"
          sizes="100vw"
          priority
          caption="The ABIBAS homepage — a promise, a pouch and the hero dish."
          label="Homepage"
          tone="light"
        />
      </div>

      <section className="container-x pb-20 md:pb-28">
        <SectionHeading index="01" label="The brand / 物語" tone="light" />
        <div className="mt-8 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <TextReveal
              as="h2"
              className="font-serif text-title"
              lines={[
                "A small house",
                <>
                  for <em className="italic">big flavour.</em>
                </>,
              ]}
            />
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
                    <h3 className="col-span-10 font-serif text-2xl tracking-tight sm:col-span-11">
                      {item.title}
                    </h3>
                    <p className="col-span-10 col-start-3 text-sm leading-relaxed text-ink/65 sm:col-span-10 sm:col-start-2">
                      {item.text}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>

            <CaseFacts facts={project.facts} tone="light" className="mt-10" />
          </div>
        </div>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <SectionHeading index="02" label="Identity / 意匠" tone="light" />
        <div className="mt-8 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-serif text-title">
              Packaging first. <em className="italic">Then everything else.</em>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/70">
              The identity is built like a spice-house larder: a serif wordmark,
              a circular seal, tight uppercase labels and a deep masala maroon
              carried from the pouch to the page.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-px border border-ink/15 bg-ink/15">
              {palette.map((color) => (
                <div key={color.name} className="bg-paper p-3">
                  <div
                    className="h-16 w-full border border-ink/10"
                    style={{ backgroundColor: color.color }}
                  />
                  <p className="mt-3 text-[10px] uppercase leading-relaxed tracking-[0.14em] text-ink/60">
                    {color.name}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-ink/65">
              Palette approximated from the live prototype.
            </p>
          </div>

          <div className="border-t border-ink/15 md:col-span-6 md:col-start-7">
            {project.designDirection.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="border-b border-ink/15 py-6">
                  <span
                    className="font-mono text-[11px] tracking-[0.2em]"
                    style={{ color: project.accent }}
                  >
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl tracking-tight sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/65">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <SectionHeading index="03" label="The storefront / 店" tone="light" />
        <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <CaseMedia
              src="/media/work/abibas/product.jpg"
              alt={project.shots[1].alt}
              ratio="aspect-[16/10]"
              sizes="(min-width: 768px) 66vw, 100vw"
              caption={project.shots[1].caption}
              label="Product page"
              tone="light"
            />
          </div>
          <div className="md:col-span-3 md:col-start-10 md:pb-10">
            <h2 className="font-serif text-3xl tracking-tight">
              A product page that reads like a spread.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              Packaging, serving and ingredient imagery sit alongside price,
              heat, blend notes and the add-to-bag control.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-ink/65">
              Ratings and product details shown are illustrative demo data.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-4">
            <h2 className="font-serif text-3xl tracking-tight">
              Beyond a single page.
            </h2>
            <ol className="mt-8 border-t border-ink/15">
              {project.experience.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.04}>
                  <li className="border-b border-ink/15 py-4">
                    <div className="flex items-baseline gap-3">
                      <span
                        className="font-mono text-[11px] tracking-[0.2em]"
                        style={{ color: project.accent }}
                      >
                        0{index + 1}
                      </span>
                      <h3 className="font-serif text-xl tracking-tight">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 pl-7 text-sm leading-relaxed text-ink/65">
                      {item.text}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <CaseMedia
              src="/media/work/abibas/shelf.jpg"
              alt={project.shots[2].alt}
              ratio="aspect-[16/10]"
              sizes="(min-width: 768px) 58vw, 100vw"
              caption={project.shots[2].caption}
              label="Shop"
              tone="light"
            />
          </div>
        </div>

        <div className="mt-14">
          <CaseMedia
            src="/media/work/abibas/featured.jpg"
            alt={project.shots[3].alt}
            ratio="aspect-[1440/750]"
            sizes="100vw"
            caption={project.shots[3].caption}
            label="Collection"
            tone="light"
          />
        </div>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <SectionHeading index="04" label="The kitchen / 台所" tone="light" />
        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <h2 className="font-serif text-title md:col-span-7">
            A notebook, a kitchen,{" "}
            <em className="italic">and eight blends.</em>
          </h2>
          <p className="max-w-xs pb-2 text-sm leading-relaxed text-ink/70 md:col-span-4 md:col-start-9">
            Recipes, a spice journal and a flavour map give the brand somewhere
            to live well past the shelf.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-ink/15 py-4 font-serif text-lg italic text-ink/70">
          {notes.map((note, index) => (
            <span key={note} className="inline-flex items-center gap-5">
              {note}
              {index < notes.length - 1 && (
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full"
                  style={{ backgroundColor: project.accent }}
                />
              )}
            </span>
          ))}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-4">
            <CaseMedia
              src="/media/work/abibas/food-tikka.jpg"
              alt="Chargrilled chicken tikka — demo photography styled for the Abibas prototype"
              ratio="aspect-[4/5]"
              sizes="(min-width: 768px) 32vw, 100vw"
              caption="Demo food photography — styled for the prototype."
              label="Demo imagery"
              tone="light"
              imgClassName="object-center"
            />
          </div>
          <div className="md:col-span-8">
            <CaseMedia
              src="/media/work/abibas/food-curry.jpg"
              alt={project.shots[5].alt}
              ratio="aspect-[16/9]"
              sizes="(min-width: 768px) 64vw, 100vw"
              caption={project.shots[5].caption}
              label="Demo imagery"
              tone="light"
              imgClassName="object-center"
            />
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <CaseMedia
                src="/media/work/abibas/food-grill.jpg"
                alt="Grilled chicken with herbs — demo editorial photography for Abibas"
                ratio="aspect-[4/3]"
                sizes="(min-width: 768px) 32vw, 100vw"
                caption="Licensed stock, styled for the prototype."
                label="Demo imagery"
                tone="light"
                imgClassName="object-center"
              />
              <CaseMedia
                src="/media/work/abibas/story.jpg"
                alt={project.shots[4].alt}
                ratio="aspect-[4/3]"
                sizes="(min-width: 768px) 32vw, 100vw"
                caption={project.shots[4].caption}
                label="Story"
                tone="light"
              />
            </div>
          </div>
        </div>
        <p className="mt-5 max-w-2xl text-xs leading-relaxed text-ink/65">
          Food photography is licensed stock styled for this prototype.
          Product names, packaging, prices and ratings are fictional demo
          content.
        </p>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <SectionHeading index="05" label="The prototype / 試作" tone="light" />
        <div className="mt-8 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-serif text-title">
              Honest about being <em className="italic">a prototype.</em>
            </h2>
            <div
              className="mt-8 border p-5"
              style={{ borderColor: "rgba(125,31,26,0.35)" }}
            >
              <p
                className="text-label"
                style={{ color: project.accent }}
              >
                Demo notice — in the interface
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                Product names, packaging, prices and ratings are fictional demo
                content. Food photography is licensed stock styled for this
                prototype. No real orders are taken and no payments are
                processed.
              </p>
            </div>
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

          <div className="border-t border-ink/15 md:col-span-6 md:col-start-7">
            {project.development.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="border-b border-ink/15 py-6">
                  <h3 className="font-serif text-2xl tracking-tight sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/65">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
            <div className="mt-8">
              <p className="text-label text-ink/65">06 — Reflection</p>
              <p className="mt-4 font-serif text-2xl leading-snug tracking-tight sm:text-3xl">
                {project.reflection}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CaseGallery project={project} tone="light" />

      <section className="container-x pb-20 pt-16 md:pb-28 md:pt-24">
        <VisitProject project={project} tone="light" />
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
