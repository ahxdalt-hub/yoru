"use client";

import Image from "next/image";
import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

interface BeforeAfterProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  caption?: string;
  label?: string;
  ratio?: string;
  className?: string;
}

export function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  caption,
  label = "AFTER · 4×",
  ratio = "aspect-[3/2]",
  className,
}: BeforeAfterProps) {
  const [position, setPosition] = useState(50);

  return (
    <figure className={className}>
      <div
        className={cn(
          "group relative select-none overflow-hidden bg-ink-2 focus-within:outline focus-within:outline-1 focus-within:outline-offset-4 focus-within:outline-shu",
          ratio
        )}
      >
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          sizes="(min-width: 1024px) 72vw, 100vw"
          className="object-cover"
        />

        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={beforeAlt}
            fill
            sizes="(min-width: 1024px) 72vw, 100vw"
            className="object-cover"
          />
        </div>

        <span className="pointer-events-none absolute left-4 top-4 bg-ink/70 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-paper backdrop-blur-sm">
          Before
        </span>
        <span className="pointer-events-none absolute right-4 top-4 bg-paper/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-ink">
          {label}
        </span>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-px bg-paper/90"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 inline-flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-paper/40 bg-paper text-ink shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
            <MoveHorizontal className="h-4 w-4" strokeWidth={1.6} />
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={0.1}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Drag to compare the original image with Fovea's 4× enhancement"
          className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
        />
      </div>

      {(caption || label) && (
        <figcaption className="mt-3 flex items-start justify-between gap-6 text-label text-mist/65">
          {caption && <span>{caption}</span>}
          <span className="shrink-0">Drag to compare</span>
        </figcaption>
      )}
    </figure>
  );
}
