import { ParallaxImage } from "@/components/media/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

const facts = [
  { label: "Practice", value: "Independent" },
  { label: "Focus", value: "Software, brands, interfaces" },
  { label: "Method", value: "Build, test, refine" },
  { label: "Timezone", value: "IST — Asia/Kolkata" },
];

export function IntroSection() {
  return (
    <section
      id="intro"
      aria-labelledby="intro-title"
      className="container-x relative py-20 md:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Reveal>
            <SectionHeading index="01" label="The maker / つくる人" />
          </Reveal>

          <TextReveal
            as="h2"
            id="intro-title"
            className="mt-8 font-serif text-title"
            lines={[
              "An independent builder,",
              "turning curiosity",
              <>
                into <em className="italic text-shu">things that exist.</em>
              </>,
            ]}
          />

          <Reveal delay={0.1}>
            <div className="mt-9 grid gap-5 text-sm leading-relaxed text-mist/80 sm:grid-cols-2">
              <p>
                YORU is the work of one young independent maker — someone who
                would rather ship a real thing than describe a perfect one. I
                work across software, brands and interfaces, usually late,
                usually from scratch.
              </p>
              <p>
                No agency behind it, no team to hide in. Just a long attention
                span, a taste for restraint, and the habit of following an idea
                until it becomes something people can use.
              </p>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-paper/15 pt-6 text-sm sm:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-label text-mist/65">{fact.label}</dt>
                  <dd className="mt-2 leading-snug text-paper/85">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9">
              <ActionLink href="/about">Read the full story</ActionLink>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <Reveal delay={0.15}>
            <ParallaxImage
              src="/media/editorial/lamp.jpg"
              alt="A warm desk lamp beside a laptop and notebook at night"
              ratio="aspect-[4/5]"
              sizes="(min-width: 1024px) 32vw, 100vw"
              strength={7}
              caption="Fig. 01 — The desk, after hours"
              credit="Pexels"
              imgClassName="saturate-[0.85] contrast-[1.03]"
            />
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 border-t border-paper/15 pt-5 pr-8">
              <p className="font-serif text-2xl italic leading-snug text-paper/90">
                夜 — the quiet hours the work is made in.
              </p>
              <p className="jp mt-4 text-label tracking-[0.3em] text-mist/65">
                静かな夜
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
