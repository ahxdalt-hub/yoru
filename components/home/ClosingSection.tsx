import Link from "next/link";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { Reveal } from "@/components/motion/Reveal";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { TextReveal } from "@/components/motion/TextReveal";
import { ActionLink } from "@/components/ui/ActionLink";
import { site } from "@/data/site";
import { filmClips } from "@/lib/media";

export function ClosingSection() {
  return (
    <section
      id="closing"
      aria-labelledby="closing-title"
      className="relative border-t border-paper/10"
    >
      <div className="container-x pt-16 md:pt-24">
        <Reveal>
          <RevealFrame>
            <figure className="relative overflow-hidden bg-ink-2">
              <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[21/9]">
                <CinematicVideo
                  clip={filmClips.tokyo}
                  videoClassName="object-cover object-[center_55%] saturate-[0.82] contrast-[1.05] brightness-[0.8]"
                  rootMargin="320px 0px"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/15"
                />
                <span aria-hidden="true" className="plate-grain" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 border border-paper/10 sm:inset-6"
                />
                <figcaption className="absolute inset-x-4 bottom-4 flex flex-col items-start gap-1 text-label text-paper/80 sm:inset-x-6 sm:bottom-6 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                  <span>Fig. 05 — 夜の街</span>
                  <span className="text-mist/70">
                    Tokyo, after dark — Mixkit
                  </span>
                </figcaption>
              </div>
            </figure>
          </RevealFrame>
        </Reveal>
      </div>

      <div className="container-x py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-label text-mist/65">05 — Closing / 終</p>
            </Reveal>

            <TextReveal
              as="h2"
              id="closing-title"
              className="mt-6 font-serif text-display"
              lines={[
                "Let’s make",
                <>
                  something{" "}
                  <em className="italic text-shu">worth the night.</em>
                </>,
              ]}
            />

            <Reveal delay={0.1}>
              <p className="mt-7 max-w-md text-sm leading-relaxed text-mist/75">
                If you have an idea, a question, or a project that deserves to
                exist — the inbox is open and read.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
                <ActionLink href="/contact" variant="solid">
                  Start a conversation
                </ActionLink>
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline font-serif text-2xl tracking-tight text-paper transition-colors hover:text-shu sm:text-3xl"
                >
                  {site.email}
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.15}>
              <div className="flex flex-col items-start gap-7 border-t border-paper/15 pt-6 lg:items-end lg:text-right">
                <div className="flex items-baseline gap-3">
                  <span className="font-sans text-base font-semibold tracking-[0.34em] text-paper">
                    YORU
                  </span>
                  <span className="jp text-4xl leading-none text-shu">夜</span>
                </div>

                <nav
                  aria-label="Closing"
                  className="flex flex-col items-start gap-3 lg:items-end"
                >
                  <Link
                    href="/work"
                    className="link-underline text-label text-mist/70 transition-colors hover:text-paper"
                  >
                    Work archive
                  </Link>
                  <Link
                    href="/about"
                    className="link-underline text-label text-mist/70 transition-colors hover:text-paper"
                  >
                    About YORU
                  </Link>
                  <Link
                    href="/contact"
                    className="link-underline text-label text-mist/70 transition-colors hover:text-paper"
                  >
                    Contact
                  </Link>
                </nav>

                <p className="max-w-[15rem] text-xs leading-relaxed text-mist/65 lg:text-right">
                  夜 — independent work, made in the quiet hours.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
