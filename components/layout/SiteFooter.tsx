import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { LocalTime } from "@/components/interaction/LocalTime";
import { SoundToggle } from "@/components/interaction/SoundProvider";
import { Reveal } from "@/components/motion/Reveal";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { footageLicenseLinks } from "@/lib/media";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-paper/10 bg-ink">
      <div className="container-x py-16 md:py-24">
        <Reveal>
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="text-label text-mist/65">YORU — 夜</p>
              <p className="mt-5 max-w-md font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl">
                Make things{" "}
                <em className="italic text-shu">worth the night.</em>
              </p>
              <p className="mt-7 max-w-sm text-sm leading-relaxed text-mist/75">
                An independent practice documenting the software, brands and
                experiments it builds — honestly, and at its own pace.
              </p>
              <div className="mt-9">
                <Logo />
              </div>
            </div>

            <nav aria-label="Footer" className="md:col-span-2 md:col-start-8">
              <p className="mb-5 text-label text-mist/65">Index</p>
              <ul className="space-y-3">
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="link-underline text-sm text-mist/80 transition-colors hover:text-paper"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="md:col-span-3">
              <p className="mb-5 text-label text-mist/65">Work</p>
              <ul className="space-y-3">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/work/${project.slug}`}
                      className="group flex items-baseline justify-between gap-3 text-sm text-mist/80 transition-colors hover:text-paper"
                    >
                      <span className="link-underline">{project.name}</span>
                      <span className="font-mono text-[10px] text-mist/65 transition-colors group-hover:text-shu">
                        {project.index}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 border-t border-paper/10 pt-6">
          <div className="flex flex-col gap-5 text-label text-mist/65 sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} YORU 夜 — Independent work, made after dark</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={`mailto:${site.email}`}
                className="link-underline transition-colors hover:text-paper"
              >
                {site.email}
              </a>
              <LocalTime />
              <SoundToggle />
            </div>
            <a
              href="#main"
              className="link-underline transition-colors hover:text-paper"
            >
              Back to top ↑
            </a>
          </div>

          <p className="mt-5 max-w-4xl text-[11px] leading-relaxed text-mist/65">
            Footage — Coverr &amp; Mixkit. Stills — Pexels. All used under their
            free licenses.{" "}
            {footageLicenseLinks.map((link, index) => (
              <span key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${link.label} license`}
                  className="link-underline transition-colors hover:text-paper"
                >
                  {link.label}
                </a>
                {index < footageLicenseLinks.length - 1 ? " · " : "."}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
