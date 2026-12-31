"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { LocalTime } from "@/components/interaction/LocalTime";
import { SoundToggle } from "@/components/interaction/SoundProvider";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 16);
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => {
      const firstLink =
        menuRef.current?.querySelector<HTMLAnchorElement>("a[href]");
      firstLink?.focus({ preventScroll: true });
    });
    return () => {
      window.cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(href + "/");

  const isHome = pathname === "/";
  const lightTopRoutes = ["/work/abibas", "/work/prosventa"];
  const lightTop = lightTopRoutes.includes(pathname) && !scrolled && !open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          scrolled || open
            ? "border-b border-paper/10 bg-ink/85 backdrop-blur-md"
            : cn(
                "border-b border-transparent",
                isHome &&
                  "bg-gradient-to-b from-ink/70 via-ink/20 to-transparent"
              )
        )}
      >
        <div className="container-x flex h-16 items-center justify-between md:h-20">
          <Logo
            tone={lightTop ? "light" : "dark"}
            onNavigate={() => setOpen(false)}
          />

          <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "group flex items-baseline gap-1.5 text-label transition-colors duration-300",
                  lightTop
                    ? isActive(item.href)
                      ? "text-ink"
                      : "text-ink/65 hover:text-ink"
                    : isActive(item.href)
                      ? "text-paper"
                      : "text-mist/70 hover:text-paper"
                )}
              >
                <span
                  className={cn(
                    "text-[9px] transition-colors group-hover:text-shu",
                    lightTop ? "text-ink/65" : "text-mist/65"
                  )}
                >
                  {item.index}
                </span>
                <span
                  className={cn(
                    "link-underline pb-0.5",
                    isActive(item.href) && "after:scale-x-100"
                  )}
                >
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <LocalTime
              className={cn(
                "hidden text-label lg:block",
                lightTop ? "text-ink/65" : "text-mist/65"
              )}
            />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center border transition-colors md:hidden",
                lightTop
                  ? "border-ink/20 text-ink hover:border-ink/50"
                  : "border-paper/15 text-paper hover:border-paper/40"
              )}
            >
              {open ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        <span
          ref={progressRef}
          aria-hidden="true"
          className="scroll-progress pointer-events-none absolute bottom-0 left-0 block h-px w-full origin-left bg-shu/80 will-change-transform"
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{
              clipPath: "inset(0 0 100% 0)",
              transition: { duration: 0.36, ease: EASE.expo },
            }}
            transition={{ duration: 0.55, ease: EASE.expo }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-ink px-5 pb-8 pt-24 sm:px-8 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {site.nav.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.14 + index * 0.06,
                    duration: 0.55,
                    ease: EASE.expo,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="group flex items-baseline gap-4 border-b border-paper/10 py-5"
                  >
                    <span className="text-label text-shu transition-colors">
                      {item.index}
                    </span>
                    <span className="font-serif text-5xl leading-none tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-active:translate-x-1">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.55, ease: EASE.expo }}
              className="mt-12"
            >
              <p className="mb-3 text-label text-mist/65">Projects</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2.5">
                {projects.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    onClick={() => setOpen(false)}
                    className="font-mono text-xs tracking-wider text-mist/75 transition-colors hover:text-paper"
                  >
                    {project.name}
                  </Link>
                ))}
              </div>
              <a
                href={`mailto:${site.email}`}
                className="mt-8 inline-flex items-center gap-2 text-label text-paper"
              >
                {site.email}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-paper/10 pt-5">
                <LocalTime className="text-label text-mist/65" />
                <SoundToggle />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
