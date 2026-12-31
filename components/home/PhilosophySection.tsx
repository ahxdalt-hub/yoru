import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { philosophy } from "@/data/home";

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-title"
      className="relative overflow-hidden bg-paper text-ink"
    >
      <span
        aria-hidden="true"
        className="jp pointer-events-none absolute bottom-8 right-6 hidden select-none text-[17rem] leading-none text-ink/[0.04] lg:block"
      >
        夜
      </span>

      <div className="container-x py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionHeading
                  index="03"
                  label="Approach / 姿勢"
                  tone="light"
                />
              </Reveal>

              <TextReveal
                as="h2"
                id="philosophy-title"
                className="mt-8 font-serif text-title"
                track={{ from: "0.02em", to: "-0.022em" }}
                lines={[
                  "How the work",
                  <>
                    gets <em className="italic text-shu">made.</em>
                  </>,
                ]}
              />

              <Reveal delay={0.1}>
                <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink/70">
                  A few beliefs that shape every project — from the first sketch
                  to the final deploy.
                </p>

                <div className="mt-10 flex items-center gap-5 border-t border-ink/15 pt-6">
                  <span className="jp text-4xl leading-none text-shu">夜</span>
                  <p className="max-w-[16rem] text-xs leading-relaxed text-ink/65">
                    Most of it happens between midnight and morning — when the
                    noise stops and the work starts.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="relative z-10 lg:col-span-6 lg:col-start-7">
            <ol className="border-t border-ink/15">
              {philosophy.map((item, index) => (
                <Reveal key={item.index} delay={index * 0.04}>
                  <li className="grid grid-cols-12 gap-x-4 gap-y-2 border-b border-ink/15 py-7 sm:py-9">
                    <span className="col-span-2 font-mono text-[11px] tracking-[0.2em] text-shu sm:col-span-1">
                      {item.index}
                    </span>
                    <h3 className="col-span-10 font-serif text-2xl tracking-tight sm:col-span-11 sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="col-span-10 col-start-3 mt-1 max-w-xl text-sm leading-relaxed text-ink/65 sm:col-span-10 sm:col-start-2">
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
  );
}
