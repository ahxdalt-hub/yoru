import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  label: string;
  tone?: "dark" | "light";
  accentColor?: string;
  className?: string;
}

export function SectionHeading({
  index,
  label,
  tone = "dark",
  accentColor,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 text-label",
        tone === "light" ? "text-smoke" : "text-mist/65",
        className
      )}
    >
      <span
        className="text-shu"
        style={accentColor ? { color: accentColor } : undefined}
      >
        {index}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "h-px flex-1",
          tone === "light" ? "bg-ink/15" : "bg-paper/15"
        )}
      />
      <span>{label}</span>
    </div>
  );
}
