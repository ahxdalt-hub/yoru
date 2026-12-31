import { cn } from "@/lib/utils";

const items = [
  "Independent work",
  "夜",
  "Software",
  "Brands",
  "Experiments",
  "After dark",
  "夜",
  "Craft",
];

export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee overflow-hidden border-y border-paper/10 bg-ink py-5"
    >
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-12 pr-12">
            {items.map((item, index) => (
              <span
                key={index}
                className={cn(
                  "whitespace-nowrap",
                  item === "夜"
                    ? "jp text-2xl text-shu"
                    : "font-serif text-xl italic tracking-wide text-paper/80"
                )}
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
