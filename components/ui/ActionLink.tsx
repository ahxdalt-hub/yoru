"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActionLinkProps {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  variant?: "line" | "solid" | "ink";
  className?: string;
}

export function ActionLink({
  href,
  children,
  external,
  variant = "line",
  className,
}: ActionLinkProps) {
  const classes = cn(
    "group inline-flex items-center gap-3 text-label transition-[color,background-color,border-color,transform] duration-300 active:scale-[0.985]",
    variant === "line" &&
      "border-b border-current/25 pb-2.5 hover:border-shu hover:text-shu",
    variant === "solid" &&
      "bg-paper px-6 py-3.5 text-ink hover:bg-shu hover:text-paper",
    variant === "ink" &&
      "bg-ink px-6 py-3.5 text-paper hover:bg-shu hover:text-paper",
    className
  );

  const inner = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="inline-flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
      >
        {external ? (
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        ) : (
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        )}
      </span>
    </>
  );

  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} data-cursor="hover">
        {inner}
      </a>
    );
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className={classes}
        data-cursor="hover"
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} data-cursor="hover">
      {inner}
    </Link>
  );
}
