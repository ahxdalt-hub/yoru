import type { Metadata } from "next";
import { Seal } from "@/components/brand/Seal";
import { FilmBand } from "@/components/media/FilmBand";
import { ParallaxImage } from "@/components/media/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { WorkIndex } from "@/components/project/WorkIndex";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";
import { filmClips } from "@/lib/media";

export const metadata: Metadata = {
  title: "About",
  description:
    "About YORU (夜) — an independent practice of one, documenting the software, brands and experiments it builds.",
};

export default function AboutPage() {
  return (
    <div className="pt-28 md:pt-36">
      <section className="container-x">
        <p className="text-label text-mist/65">About — 夜について</p>
        <SplitText
          as="h1"
          trigger="mount"
          mode="words"
          delay={0.05}
          className="mt-6 font-serif text-hero"
          ariaLabel="A practice of one."
        >
          {"A practice"}
          <br />
          {"of "}
          <em className="italic">one.</em>
        </SplitText>

        <div className="mt-12 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="font-serif text-subtitle leading-snug">
              YORU — 夜, the Japanese word for night — is the independent
              practice and portfolio of a single maker.
            </p>
            <div className="mt-8 grid gap-5 text-sm leading-relaxed text-mist/80 sm:grid-cols-2">
              <p>
                It exists to document the work honestly: software products in
                development, live tools people can buy, brand prototypes, and
                the quiet experiments in between.
              </p>
              <p>
                There is no agency behind it and no team to scale. Just a
                preference for useful, focused work — built carefully, shipped
                under its own name, and described without borrowed adjectives.
              </p>
            </div>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <Seal className="h-12 w-12 text-2xl" />
            <dl className="mt-8 space-y-4 border-t border-paper/15 pt-6 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-label text-mist/65">Name</dt>
                <dd>
                  YORU <span className="jp">夜</span>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-label text-mist/65">Meaning</dt>
                <dd>Night</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-label text-mist/65">Practice</dt>
                <dd>Independent</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-label text-mist/65">Projects</dt>
                <dd>Five, and counting</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="container-x mt-16 md:mt-24">
        <Reveal>
          <ParallaxImage
            src="/media/hero/detail.jpg"
            alt="Monochrome modern architecture in Bristol"
            ratio="aspect-[16/10] lg:aspect-[21/9]"
            sizes="100vw"
            strength={7}
            caption="Fig. 02 — Study in structure"
            credit="Pexels"
          />
        </Reveal>
      </div>

      <section className="mt-20 bg-paper text-ink md:mt-32">
        <div className="container-x py-20 md:py-28">
          <SectionHeading index="01" label="Principles" tone="light" />
          <SplitText
            as="h2"
            mode="words"
            className="mt-8 max-w-3xl font-serif text-title"
          >
            {"Four rules the work "}
            <em className="italic">is held to.</em>
          </SplitText>
          <div className="mt-12 grid gap-px bg-ink/15 sm:grid-cols-2">
            {site.principles.map((principle) => (
              <Reveal key={principle.index} className="bg-paper">
                <div className="h-full p-6 sm:p-8">
                  <span className="text-label text-shu">{principle.index}</span>
                  <h3 className="mt-4 font-serif text-3xl tracking-tight">
                    {principle.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/70">
                    {principle.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Film interlude"
        className="container-x pt-16 md:pt-24"
      >
        <Reveal>
          <FilmBand
            clip={filmClips.rain}
            ratio="aspect-[16/10] lg:aspect-[21/9]"
            videoClassName="saturate-[0.82] contrast-[1.06] brightness-[0.85]"
            eyebrow="The night practice — 夜"
            title={
              <>
                Most of the work happens{" "}
                <em className="italic text-shu">when the city is quiet.</em>
              </>
            }
            caption="Fig. 03 — Rain on glass"
            credit="Window on a rainy day — Mixkit"
          />
        </Reveal>
      </section>

      <section className="container-x py-20 md:py-28">
        <SectionHeading index="02" label="The work" />
        <SplitText
          as="h2"
          mode="words"
          className="mt-8 font-serif text-title"
        >
          {"Five projects, "}
          <em className="italic">one shelf.</em>
        </SplitText>
        <div className="mt-10">
          <WorkIndex />
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-8 border-t border-paper/15 pt-12 md:flex-row md:items-end">
          <p className="max-w-xl font-serif text-3xl leading-tight sm:text-4xl">
            Curious, booking a conversation, or just saying hello —{" "}
            <em className="italic text-shu">the inbox is open.</em>
          </p>
          <ActionLink href="/contact" variant="solid">
            Get in touch
          </ActionLink>
        </div>
      </section>
    </div>
  );
}
