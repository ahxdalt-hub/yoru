import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/interaction/ContactForm";
import { FilmBand } from "@/components/media/FilmBand";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { filmClips } from "@/lib/media";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Write to YORU — questions, ideas, partnerships or just a hello.",
};

export default function ContactPage() {
  return (
    <div className="pt-28 md:pt-36">
      <section className="container-x pb-20 md:pb-28">
        <p className="text-label text-mist/65">Contact — 連絡</p>
        <SplitText
          as="h1"
          trigger="mount"
          mode="words"
          delay={0.05}
          className="mt-6 font-serif text-hero"
          ariaLabel="Say hello."
        >
          {"Say "}
          <em className="italic text-shu">hello.</em>
        </SplitText>

        <div className="mt-10">
          <Reveal>
            <FilmBand
              clip={filmClips.bokeh}
              ratio="aspect-[16/6] sm:aspect-[21/6]"
              videoClassName="saturate-[0.85] contrast-[1.04] brightness-[0.78]"
              caption="Fig. — Traffic lights, out of focus"
              credit="Blurred abstract car lights at night — Mixkit"
            />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-mist/80">
              Questions, ideas, partnerships or just curiosity about what is
              being built — write a line. Messages are read and answered when
              it matters.
            </p>

            <div className="mt-9">
              <p className="text-label text-mist/65">Email</p>
              <a
                href={`mailto:${site.email}`}
                className="link-underline mt-3 inline-block font-serif text-2xl tracking-tight text-paper transition-colors hover:text-shu sm:text-3xl"
              >
                {site.email}
              </a>
            </div>

            <div className="mt-10 border-t border-paper/15 pt-6">
              <p className="text-label text-mist/65">Or start with the work</p>
              <ul className="mt-4 max-w-sm space-y-3">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/work/${project.slug}`}
                      className="group flex items-baseline justify-between gap-3 text-sm text-mist/80 transition-colors hover:text-paper"
                    >
                      <span>{project.name}</span>
                      <span className="font-mono text-[10px] text-mist/65 transition-colors group-hover:text-shu">
                        {project.index}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <SectionHeading index="01" label="Write a message" className="mb-8" />
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
