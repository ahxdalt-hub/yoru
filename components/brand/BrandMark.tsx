"use client";

import { useEffect, useId } from "react";
import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  tone?: "dark" | "light";
  perked?: boolean;
  className?: string;
  title?: string;
  peek?: MotionValue<number>;
  gazeX?: MotionValue<number>;
  gazeY?: MotionValue<number>;
  earFlatten?: MotionValue<number>;
}

const spring = { type: "spring" as const, stiffness: 300, damping: 16 };

export function BrandMark({
  tone = "dark",
  perked = false,
  className,
  title,
  peek,
  gazeX,
  gazeY,
  earFlatten,
}: BrandMarkProps) {
  const uid = useId().replace(/:/g, "");
  const leftClipId = `eye-clip-l-${uid}`;
  const rightClipId = `eye-clip-r-${uid}`;

  const fallbackPeek = useMotionValue(perked ? 1 : 0.2);
  const idle = useMotionValue(0);

  useEffect(() => {
    if (!peek) fallbackPeek.set(perked ? 1 : 0.2);
  }, [peek, perked, fallbackPeek]);

  const eyePeek = peek ?? fallbackPeek;
  const gx = gazeX ?? idle;
  const gy = gazeY ?? idle;
  const flatten = earFlatten ?? idle;

  const eyeScaleY = useTransform(eyePeek, [0, 1], [0.04, 1]);
  const eyeScaleX = useTransform(eyePeek, [0, 1], [0.82, 1]);
  const pupilX = useTransform(gx, [-1, 1], [-7, 7]);
  const pupilY = useTransform(gy, [-1, 1], [-6, 6]);
  const earRotateL = useTransform(flatten, [0, 1], [0, -14]);
  const earRotateR = useTransform(flatten, [0, 1], [0, 14]);

  return (
    <svg
      viewBox="0 0 200 170"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn("cat-glyph block w-auto", className)}
      data-tone={tone}
    >
      <defs>
        <clipPath id={leftClipId}>
          <ellipse cx="76" cy="92" rx="21" ry="27" transform="rotate(-8 76 92)" />
        </clipPath>
        <clipPath id={rightClipId}>
          <ellipse cx="124" cy="92" rx="21" ry="27" transform="rotate(8 124 92)" />
        </clipPath>
      </defs>

      <g fill="currentColor" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "50% 100%", rotate: earRotateL }}
        >
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            animate={{ opacity: perked ? 0 : 1, scale: perked ? 0.55 : 1 }}
            transition={spring}
          >
            <path d="M52 64 C 45 48 43 32 47 23 C 49 18 55 17 59 21 L 83 42 Z" strokeWidth="5" />
          </motion.g>
        </motion.g>
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "50% 100%", rotate: earRotateR }}
        >
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            animate={{ opacity: perked ? 0 : 1, scale: perked ? 0.55 : 1 }}
            transition={spring}
          >
            <path d="M148 64 C 155 48 157 32 153 23 C 151 18 145 17 141 21 L 117 42 Z" strokeWidth="5" />
          </motion.g>
        </motion.g>

        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "50% 100%", rotate: earRotateL }}
        >
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            animate={{ opacity: perked ? 1 : 0, scale: perked ? 1 : 0.5 }}
            transition={spring}
          >
            <path d="M57 68 C 51 47 58 19 64 8 C 67 1 73 2 76 8 L 96 46 Z" strokeWidth="5" />
          </motion.g>
        </motion.g>
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "50% 100%", rotate: earRotateR }}
        >
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            animate={{ opacity: perked ? 1 : 0, scale: perked ? 1 : 0.5 }}
            transition={spring}
          >
            <path d="M143 68 C 149 47 142 19 136 8 C 133 1 127 2 124 8 L 104 46 Z" strokeWidth="5" />
          </motion.g>
        </motion.g>

        <path
          d="M100 40 C 70 40 48 56 43 82 C 39 104 48 126 68 138 C 80 145 90 150 100 150 C 110 150 120 145 132 138 C 152 126 161 104 157 82 C 152 56 130 40 100 40 Z"
          strokeWidth="5"
        />
      </g>

      <g>
        <motion.g
          style={{
            transformBox: "fill-box",
            transformOrigin: "50% 50%",
            scaleX: eyeScaleX,
            scaleY: eyeScaleY,
          }}
        >
          <ellipse
            cx="76"
            cy="92"
            rx="21"
            ry="27"
            transform="rotate(-8 76 92)"
            fill="var(--cat-eye)"
          />
          <g clipPath={`url(#${leftClipId})`}>
            <motion.g style={{ x: pupilX, y: pupilY }}>
              <ellipse
                cx="79"
                cy="89"
                rx="4.5"
                ry="10"
                transform="rotate(6 79 89)"
                fill="currentColor"
              />
            </motion.g>
          </g>
        </motion.g>

        <motion.g
          style={{
            transformBox: "fill-box",
            transformOrigin: "50% 50%",
            scaleX: eyeScaleX,
            scaleY: eyeScaleY,
          }}
        >
          <ellipse
            cx="124"
            cy="92"
            rx="21"
            ry="27"
            transform="rotate(8 124 92)"
            fill="var(--cat-eye)"
          />
          <g clipPath={`url(#${rightClipId})`}>
            <motion.g style={{ x: pupilX, y: pupilY }}>
              <ellipse
                cx="121"
                cy="89"
                rx="4.5"
                ry="10"
                transform="rotate(-6 121 89)"
                fill="currentColor"
              />
            </motion.g>
          </g>
        </motion.g>
      </g>

      <g stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" fill="none">
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
          animate={{ opacity: perked ? 0 : 1 }}
          transition={spring}
        >
          <path d="M40 100 L 17 96" />
          <path d="M42 116 L 19 118" />
          <path d="M160 100 L 183 96" />
          <path d="M158 116 L 181 118" />
        </motion.g>
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
          animate={{ opacity: perked ? 1 : 0 }}
          transition={spring}
        >
          <path d="M40 122 L 18 134" />
          <path d="M46 136 L 24 148" />
          <path d="M160 122 L 182 134" />
          <path d="M154 136 L 176 148" />
        </motion.g>
      </g>
    </svg>
  );
}
