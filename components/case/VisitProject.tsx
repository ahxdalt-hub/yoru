import { ArrowUpRight } from "lucide-react";
import { ActionLink } from "@/components/ui/ActionLink";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function VisitProject({
  project,
  tone = "dark",
}: {
  project: Project;
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-7 border-t pt-8 md:flex-row md:items-end md:justify-between",
        tone === "light" ? "border-ink/15" : "border-paper/15"
      )}
    >
      <div>
        <p
          className={cn(
            "text-label",
            tone === "light" ? "text-ink/65" : "text-mist/65"
          )}
        >
          Visit the project — {project.status}
        </p>
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer noopener"
          className="group link-underline mt-3 inline-flex items-baseline gap-2 font-serif text-3xl tracking-tight transition-colors hover:text-shu sm:text-4xl"
        >
          {project.domain}
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45"
            strokeWidth={1.5}
          />
        </a>
      </div>
      <ActionLink
        href={project.url}
        external
        variant={tone === "light" ? "ink" : "solid"}
      >
        Open the live site
      </ActionLink>
    </div>
  );
}
