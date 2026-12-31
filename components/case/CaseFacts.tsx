import type { ProjectFact } from "@/data/projects";
import { cn } from "@/lib/utils";

export function CaseFacts({
  facts,
  tone = "dark",
  className,
}: {
  facts: ProjectFact[];
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 border-t",
        tone === "light" ? "border-ink/15" : "border-paper/15",
        className
      )}
    >
      {facts.map((fact, index) => (
        <div
          key={fact.label}
          className={cn(
            "border-b py-4 pr-4 last:border-b-0 md:border-b-0",
            tone === "light" ? "border-ink/15" : "border-paper/15",
            index < facts.length - 1 &&
              (tone === "light"
                ? "md:border-r md:border-ink/15"
                : "md:border-r md:border-paper/15"),
            index > 0 && "md:pl-6",
            index === 2 && "md:col-span-1"
          )}
        >
          <dt
            className={cn(
              "text-label",
              tone === "light" ? "text-ink/65" : "text-mist/65"
            )}
          >
            {fact.label}
          </dt>
          <dd
            className={cn(
              "mt-2 text-sm leading-snug",
              tone === "light" ? "text-ink/85" : "text-paper/85"
            )}
          >
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
