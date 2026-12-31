"use client";

import {
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE, STAGGER } from "@/lib/motion";
import { cn, nodeToText } from "@/lib/utils";

type SplitTag = "div" | "p" | "span" | "h1" | "h2" | "h3";

interface SplitTextProps {
  children: ReactNode;
  as?: SplitTag;
  id?: string;
  className?: string;
  wordClassName?: string;
  mode?: "words" | "chars";
  trigger?: "mount" | "view";
  delay?: number;
  stagger?: number;
  duration?: number;
  ariaLabel?: string;
}

const motionTags = {
  div: motion.div,
  p: motion.p,
  span: motion.span,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
} satisfies Record<SplitTag, unknown>;

interface RenderContext {
  mode: "words" | "chars";
  counter: number;
  wordClassName?: string;
}

interface Timing {
  duration: number;
  ease: typeof EASE.expo;
  delay: number;
  stagger: number;
}

function tokenVariants(timing: Timing) {
  return {
    hidden: { y: "115%" },
    visible: (index: number) => ({
      y: "0%",
      transition: {
        duration: timing.duration,
        ease: timing.ease,
        delay: timing.delay + index * timing.stagger,
      },
    }),
  };
}

function renderNodes(
  node: ReactNode,
  ctx: RenderContext,
  timing: Timing
): ReactNode {
  if (node === null || node === undefined || typeof node === "boolean") {
    return null;
  }

  if (typeof node === "string") {
    const parts = node.split(/(\s+)/);
    return parts.map((part, partIndex) => {
      if (part === "") return null;
      if (/^\s+$/.test(part)) {
        return (
          <span
            key={`space-${ctx.counter}-${partIndex}`}
            className="whitespace-pre"
          >
            {" "}
          </span>
        );
      }

      if (ctx.mode === "words") {
        const index = ctx.counter++;
        return (
          <span
            key={`word-${index}`}
            className={cn(
              "inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]",
              ctx.wordClassName
            )}
          >
            <motion.span
              className="inline-block will-change-transform"
              variants={tokenVariants(timing)}
              custom={index}
            >
              {part}
            </motion.span>
          </span>
        );
      }

      const chars = Array.from(part);
      return (
        <span
          key={`word-${ctx.counter}`}
          className={cn("inline-block whitespace-nowrap", ctx.wordClassName)}
        >
          {chars.map((char, charIndex) => {
            const index = ctx.counter++;
            return (
              <span
                key={`char-${index}-${charIndex}`}
                className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]"
              >
                <motion.span
                  className="inline-block will-change-transform"
                  variants={tokenVariants(timing)}
                  custom={index}
                >
                  {char}
                </motion.span>
              </span>
            );
          })}
        </span>
      );
    });
  }

  if (Array.isArray(node)) {
    return node.map((child, index) => (
      <span key={`group-${ctx.counter++}-${index}`} className="contents">
        {renderNodes(child, ctx, timing)}
      </span>
    ));
  }

  if (isValidElement(node)) {
    const element = node as ReactElement<{ children?: ReactNode }>;
    return cloneElement(element, {
      ...element.props,
      children: renderNodes(element.props.children, ctx, timing),
    });
  }

  return node;
}

export function SplitText({
  children,
  as = "div",
  id,
  className,
  wordClassName,
  mode = "words",
  trigger = "view",
  delay = 0,
  stagger,
  duration = 0.95,
  ariaLabel,
}: SplitTextProps) {
  const reduce = useReducedMotion();
  const MotionTag = motionTags[as];

  const timing: Timing = {
    duration,
    ease: EASE.expo,
    delay,
    stagger: stagger ?? (mode === "chars" ? STAGGER.char : STAGGER.word),
  };

  const ctx: RenderContext = {
    mode,
    counter: 0,
    wordClassName,
  };

  const rendered = renderNodes(children, ctx, timing);
  const isHeading = as === "h1" || as === "h2" || as === "h3";
  const label =
    ariaLabel ??
    (isHeading
      ? nodeToText(children).replace(/\s+/g, " ").trim()
      : undefined);

  return (
    <MotionTag
      id={id}
      aria-label={label}
      className={className}
      variants={{ hidden: {}, visible: {} }}
      initial={reduce ? false : "hidden"}
      animate={
        reduce
          ? undefined
          : trigger === "mount"
            ? "visible"
            : undefined
      }
      whileInView={reduce || trigger !== "view" ? undefined : "visible"}
      viewport={
        trigger === "view"
          ? { once: true, margin: "0px 0px -12% 0px" }
          : undefined
      }
    >
      {rendered}
    </MotionTag>
  );
}
