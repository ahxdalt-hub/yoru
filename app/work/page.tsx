import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { ActionLink } from "@/components/ui/ActionLink";
import { projects, type Project } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "The work archive — five independent projects by YORU: Caelmont, ClientFlow, Abibas, Prosventa and Fovea. Company, digital product, brand world, SaaS concept and desktop application.",
};

const bySlug = Object.fromEntries(
  projects.map((project) => [project.slug, project])
) as Record<string, Project>;

const categories = [
  "Company & Brand",
  "Digital Product",
  "Brand & E-commerce",
  "SaaS Concept",
  "Desktop Application",
];

export default function WorkPage() {
  const caelmont = bySlug.caelmont;
  const clientflow = bySlug.clientflow;
  const abibas = bySlug.abibas;
  const prosventa = bySlug.prosventa;
  const fovea = bySlug.fovea;

  return (
    <div>
      <section className="container-x pb-12 pt-28 md:pb-16 md:pt-36">
        <p className="text-label text-mist/65">
          Archive — 作品 · 01 — 05
        </p>

        <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end">
          <TextReveal
            as="h1"
            className="font-serif text-hero md:col-span-8"
            track={{ from: "0.015em", to: "-0.03em" }}
            lines={[
              "Work,",
              <>
                in the <em className="italic text-shu">open.</em>
              </>,
            ]}
          />
          <Reveal delay={0.1} className="md:col-span-4 md:pb-3">
            <p className="max-w-xs text-sm leading-relaxed text-mist/75">
              Five independent projects — a company, a digital product, a brand
              world, a product concept and a desktop app. Each one opens into
              its own case study.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-paper/15 py-4 text-label text-mist/65">
          <span className="text-paper/80">On the shelf</span>
          {categories.map((category) => (
            <span key={category} className="inline-flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-shu" />
              {category}
            </span>
          ))}
        </div>
      </section>

      {/* 01 — Caelmont: full-width feature */}
      <article className="border-t border-paper/10">
        <div className="container-x py-14 md:py-24">
          <Reveal>
            <TransitionLink
              href={`/work/${caelmont.slug}`}
              transitionSrc={caelmont.preview}
              transitionLabel={caelmont.name}
              data-cursor="view"
              data-cursor-label="Open Caelmont"
              className="group block"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 text-label text-mist/65">
                <span className="inline-flex items-center gap-4">
                  <span style={{ color: caelmont.accent }}>
                    {caelmont.index}
                  </span>
                  <span className="h-px w-8 bg-paper/20" />
                  <span>{caelmont.category}</span>
                </span>
                <span>{caelmont.status}</span>
              </div>

              <div className="mt-5 flex items-end justify-between gap-6">
                <h2 className="font-serif text-[clamp(3rem,8.5vw,8.5rem)] leading-[0.84] tracking-[-0.04em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                  {caelmont.name}
                  <span
                    className="jp ml-2 align-top text-[0.17em] sm:ml-4"
                    style={{ color: caelmont.accent }}
                  >
                    {caelmont.jp}
                  </span>
                </h2>
                <ArrowUpRight
                  className="mb-2 hidden h-8 w-8 shrink-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:text-shu md:block"
                  strokeWidth={1.25}
                />
              </div>

              <div
                data-transition-media
                className="relative mt-8 aspect-[16/10] overflow-hidden bg-ink-2 lg:aspect-[21/9]"
              >
                <Image
                  src="/media/work/caelmont/brands.jpg"
                  alt="The Caelmont brands page headed 'Four ventures. One standard.'"
                  fill
                  sizes="(min-width: 1024px) 94vw, 100vw"
                  priority
                  className="object-cover object-top transition-transform duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="absolute bottom-5 left-5 bg-ink/70 px-2.5 py-1 text-label text-paper backdrop-blur-sm">
                  {caelmont.index} / 05 — {caelmont.category}
                </span>
                <span className="absolute bottom-5 right-5 hidden translate-y-3 items-center gap-2 bg-paper px-4 py-2.5 text-label text-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 lg:inline-flex">
                  Open case study
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-12 md:items-start">
                <p className="font-serif text-2xl leading-snug tracking-tight sm:text-3xl md:col-span-5">
                  {caelmont.summary}
                </p>
                <p className="text-sm leading-relaxed text-mist/70 md:col-span-4 md:col-start-7">
                  {caelmont.positioning}
                </p>
                <span className="inline-flex items-center gap-2 text-label text-paper/80 transition-colors group-hover:text-shu md:col-span-2 md:col-start-11 md:justify-end">
                  Explore
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </div>
            </TransitionLink>
          </Reveal>
        </div>
      </article>

      {/* 02 — ClientFlow: large left, text right */}
      <article className="border-t border-paper/10">
        <div className="container-x py-14 md:py-24">
          <Reveal>
            <TransitionLink
              href={`/work/${clientflow.slug}`}
              transitionSrc={clientflow.preview}
              transitionLabel={clientflow.name}
              data-cursor="view"
              data-cursor-label="Open ClientFlow"
              className="group grid gap-8 md:grid-cols-12 md:items-end"
            >
              <div
                data-transition-media
                className="relative aspect-[16/10] overflow-hidden bg-ink-2 md:col-span-7"
              >
                <Image
                  src="/media/work/clientflow/inside.jpg"
                  alt="ClientFlow 'What's inside' section showing the kit's six files"
                  fill
                  sizes="(min-width: 768px) 57vw, 100vw"
                  className="object-cover object-top transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="absolute bottom-4 left-4 bg-ink/70 px-2.5 py-1 text-label text-paper backdrop-blur-sm">
                  {clientflow.index} / 05 — {clientflow.category}
                </span>
                <span className="absolute bottom-4 right-4 hidden translate-y-3 items-center gap-2 bg-paper px-4 py-2.5 text-label text-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 lg:inline-flex">
                  Open case study
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              </div>

              <div className="md:col-span-4 md:col-start-9 md:pb-4">
                <div className="flex items-center gap-3 text-label text-mist/65">
                  <span style={{ color: clientflow.accent }}>
                    {clientflow.index}
                  </span>
                  <span className="h-px w-6 bg-paper/20" />
                  <span>{clientflow.discipline}</span>
                </div>
                <h2 className="mt-3 font-serif text-4xl tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 sm:text-5xl">
                  {clientflow.name}
                  <span className="jp ml-2 align-top text-lg text-mist/65">
                    {clientflow.jp}
                  </span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-mist/75">
                  {clientflow.summary}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-mist/65">
                  {clientflow.positioning}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 border border-paper/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-mist/70">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: clientflow.accent }}
                    />
                    {clientflow.status}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-label text-paper/80 transition-colors group-hover:text-shu">
                    Case study
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45"
                      strokeWidth={1.5}
                    />
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-5 block h-px w-full origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  style={{ backgroundColor: clientflow.accent }}
                />
              </div>
            </TransitionLink>
          </Reveal>
        </div>
      </article>

      {/* 03 — Abibas: warm cream band, text left / image right */}
      <article className="bg-paper text-ink">
        <div className="container-x py-16 md:py-24">
          <Reveal>
            <TransitionLink
              href={`/work/${abibas.slug}`}
              transitionSrc={abibas.preview}
              transitionLabel={abibas.name}
              data-cursor="view"
              data-cursor-label="Open Abibas"
              className="group grid gap-8 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-4">
                <div className="flex items-center gap-3 text-label text-ink/65">
                  <span style={{ color: abibas.accent }}>
                    {abibas.index}
                  </span>
                  <span className="h-px w-6 bg-ink/20" />
                  <span>{abibas.discipline}</span>
                </div>
                <h2 className="mt-3 font-serif text-4xl tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 sm:text-5xl">
                  {abibas.name}
                  <span
                    className="jp ml-2 align-top text-lg"
                    style={{ color: abibas.accent }}
                  >
                    {abibas.jp}
                  </span>
                </h2>
                <p
                  className="mt-4 font-serif text-xl italic leading-snug"
                  style={{ color: abibas.accent }}
                >
                  {abibas.statement}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  {abibas.summary}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 border border-ink/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-ink/60">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: abibas.accent }}
                    />
                    {abibas.status}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-label text-ink/75 transition-colors group-hover:text-shu">
                    Case study
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45"
                      strokeWidth={1.5}
                    />
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-5 block h-px w-full origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  style={{ backgroundColor: abibas.accent }}
                />
              </div>

              <div
                data-transition-media
                className="relative order-first aspect-[16/10] overflow-hidden border border-ink/10 bg-paper-2 md:order-none md:col-span-8"
              >
                <Image
                  src="/media/work/abibas/shelf.jpg"
                  alt="The Abibas shop page headed 'Eight blends. One honest shelf.'"
                  fill
                  sizes="(min-width: 768px) 65vw, 100vw"
                  className="object-cover object-top transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-4 left-4 bg-paper px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-ink/80">
                  {abibas.index} / 05 — {abibas.category}
                </span>
                <span
                  className="absolute bottom-4 right-4 hidden translate-y-3 items-center gap-2 px-4 py-2.5 text-label text-paper opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 lg:inline-flex"
                  style={{ backgroundColor: abibas.accent }}
                >
                  Open case study
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              </div>
            </TransitionLink>
          </Reveal>
        </div>
      </article>

      {/* 04 — Prosventa: reversed, text left / image right */}
      <article className="border-t border-paper/10">
        <div className="container-x py-14 md:py-24">
          <Reveal>
            <TransitionLink
              href={`/work/${prosventa.slug}`}
              transitionSrc={prosventa.preview}
              transitionLabel={prosventa.name}
              data-cursor="view"
              data-cursor-label="Open Prosventa"
              className="group grid gap-8 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-4 md:pr-2">
                <div className="flex items-center gap-3 text-label text-mist/65">
                  <span style={{ color: prosventa.accent }}>
                    {prosventa.index}
                  </span>
                  <span className="h-px w-6 bg-paper/20" />
                  <span>{prosventa.discipline}</span>
                </div>
                <h2 className="mt-3 font-serif text-4xl tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 sm:text-5xl">
                  {prosventa.name}
                  <span className="jp ml-2 align-top text-lg text-mist/65">
                    {prosventa.jp}
                  </span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-mist/75">
                  {prosventa.summary}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-mist/65">
                  {prosventa.positioning}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 border border-paper/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-mist/70">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: prosventa.accent }}
                    />
                    {prosventa.status}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-label text-paper/80 transition-colors group-hover:text-shu">
                    Case study
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45"
                      strokeWidth={1.5}
                    />
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-5 block h-px w-full origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  style={{ backgroundColor: prosventa.accent }}
                />
              </div>

              <div
                data-transition-media
                className="relative aspect-[16/10] overflow-hidden bg-ink-2 md:col-span-8 md:col-start-5 md:row-start-1"
              >
                <Image
                  src="/media/work/prosventa/workspace.jpg"
                  alt="Prosventa sample workspace showing a Meridian Labs prospect with ICP fit score"
                  fill
                  sizes="(min-width: 768px) 65vw, 100vw"
                  className="object-cover object-top transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="absolute bottom-4 left-4 bg-ink/70 px-2.5 py-1 text-label text-paper backdrop-blur-sm">
                  {prosventa.index} / 05 — {prosventa.category}
                </span>
                <span className="absolute bottom-4 right-4 hidden translate-y-3 items-center gap-2 bg-paper px-4 py-2.5 text-label text-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 lg:inline-flex">
                  Open case study
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              </div>
            </TransitionLink>
          </Reveal>
        </div>
      </article>

      {/* 05 — Fovea: deep teal-black full-width finale */}
      <article className="border-t border-paper/10 bg-[#08120f]">
        <div className="container-x py-14 md:py-24">
          <Reveal>
            <TransitionLink
              href={`/work/${fovea.slug}`}
              transitionSrc={fovea.preview}
              transitionLabel={fovea.name}
              data-cursor="view"
              data-cursor-label="Open Fovea"
              className="group block"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 text-label text-mist/65">
                <span className="inline-flex items-center gap-4">
                  <span style={{ color: fovea.accent }}>{fovea.index}</span>
                  <span className="h-px w-8 bg-paper/20" />
                  <span>{fovea.category}</span>
                </span>
                <span>{fovea.status}</span>
              </div>

              <div className="mt-5 grid gap-6 md:grid-cols-12 md:items-end">
                <h2 className="font-serif text-[clamp(3rem,8.5vw,8.5rem)] leading-[0.84] tracking-[-0.04em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:col-span-7">
                  {fovea.name}
                  <span
                    className="jp ml-3 align-top text-[0.17em]"
                    style={{ color: fovea.accent }}
                  >
                    {fovea.jp}
                  </span>
                </h2>
                <p className="max-w-sm text-sm leading-relaxed text-mist/75 md:col-span-4 md:col-start-9 md:pb-3">
                  {fovea.positioning}
                </p>
              </div>

              <div
                data-transition-media
                className="relative mt-8 aspect-[16/10] overflow-hidden bg-ink-2 sm:aspect-[16/8] lg:aspect-[21/9]"
              >
                <Image
                  src="/media/work/fovea/results.jpg"
                  alt="The Fovea results section showing a genuine portrait enhancement comparison"
                  fill
                  sizes="(min-width: 1024px) 94vw, 100vw"
                  className="object-cover object-top transition-transform duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#08120f]/75 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="absolute bottom-5 left-5 bg-ink/70 px-2.5 py-1 text-label text-paper backdrop-blur-sm">
                  {fovea.index} / 05 — Genuine 4× outputs
                </span>
                <span className="absolute bottom-5 right-5 hidden translate-y-3 items-center gap-2 bg-paper px-4 py-2.5 text-label text-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 lg:inline-flex">
                  Open case study
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-12 md:items-start">
                <p className="font-serif text-2xl leading-snug tracking-tight sm:text-3xl md:col-span-5">
                  {fovea.summary}
                </p>
                <p className="text-sm leading-relaxed text-mist/70 md:col-span-4 md:col-start-7">
                  {fovea.statement}
                </p>
                <span className="inline-flex items-center gap-2 text-label text-paper/80 transition-colors group-hover:text-shu md:col-span-2 md:col-start-11 md:justify-end">
                  Explore
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </div>
            </TransitionLink>
          </Reveal>
        </div>
      </article>

      <section className="container-x border-t border-paper/10 py-20 md:py-28">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-label text-mist/65">A note on honesty</p>
            <p className="mt-4 max-w-xl font-serif text-3xl leading-tight sm:text-4xl">
              Live, prototype or concept —{" "}
              <em className="italic text-shu">each one says which.</em>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-8">
            <ActionLink href="/contact" variant="solid">
              Get in touch
            </ActionLink>
            <a
              href={`mailto:${site.email}`}
              className="link-underline text-label text-mist/70 transition-colors hover:text-paper"
            >
              {site.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
