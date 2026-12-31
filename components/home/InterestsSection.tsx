import { ParallaxImage } from "@/components/media/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { interests, type InterestItem } from "@/data/home";

function InterestRow({
  item,
  delay = 0,
}: {
  item: InterestItem;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <li className="group border-b border-paper/15">
        <div className="grid grid-cols-12 gap-x-4 gap-y-2 py-6 transition-colors duration-300 sm:items-baseline sm:py-7">
          <span className="col-span-1 font-mono text-[11px] tracking-[0.2em] text-mist/65 transition-colors duration-300 group-hover:text-shu">
            {item.index}
          </span>
          <h3 className="col-span-11 font-serif text-2xl tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 sm:col-span-5 sm:text-3xl">
            {item.title}
          </h3>
          <p className="col-span-11 col-start-2 text-sm leading-relaxed text-mist/70 transition-colors duration-300 group-hover:text-mist/90 sm:col-span-5 sm:col-start-7">
            {item.note}
          </p>
          <span className="jp hidden text-right text-sm text-mist/65 transition-colors duration-300 group-hover:text-shu sm:col-span-1 sm:block">
            {item.jp}
          </span>
        </div>
      </li>
    </Reveal>
  );
}

export function InterestsSection() {
  return (
    <section
      id="interests"
      aria-labelledby="interests-title"
      className="container-x py-20 md:py-32"
    >
      <Reveal>
        <SectionHeading index="04" label="Interests / 興味" />
      </Reveal>

      <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
        <TextReveal
          as="h2"
          id="interests-title"
          className="font-serif text-display md:col-span-7"
          lines={[
            "The subjects that",
            <>
              keep the <em className="italic">lights on.</em>
            </>,
          ]}
        />
        <Reveal delay={0.1} className="md:col-span-4 md:col-start-9 md:pb-2">
          <p className="max-w-xs text-sm leading-relaxed text-mist/75">
            Not a list of services — the areas of curiosity that keep pulling me
            back to the desk at night.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 space-y-16 md:mt-20 md:space-y-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
          <Reveal className="lg:col-span-4">
            <ParallaxImage
              src="/media/editorial/particles.jpg"
              alt="Black and white abstract texture with scattered particles"
              ratio="aspect-[3/4]"
              sizes="(min-width: 1024px) 30vw, 100vw"
              strength={6}
              caption="Fig. 03 — Signal, gathered"
              credit="Pexels"
              imgClassName="grayscale contrast-[1.04]"
            />
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6">
            <ol className="border-t border-paper/15">
              {interests.slice(0, 3).map((item, index) => (
                <InterestRow key={item.index} item={item} delay={index * 0.05} />
              ))}
            </ol>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <ol className="border-t border-paper/15">
              {interests.slice(3).map((item, index) => (
                <InterestRow key={item.index} item={item} delay={index * 0.05} />
              ))}
            </ol>
          </div>

          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
            <ParallaxImage
              src="/media/editorial/curve.jpg"
              alt="Stark concrete building corner in black and white"
              ratio="aspect-[4/5]"
              sizes="(min-width: 1024px) 30vw, 100vw"
              strength={6}
              caption="Fig. 04 — Structure, stripped back"
              credit="Pexels"
              imgClassName="grayscale contrast-[1.05]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
