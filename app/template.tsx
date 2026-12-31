"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "@/lib/motion";

let lastPathname: string | null = null;

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const isRouteChange = lastPathname !== null && lastPathname !== pathname;

  useEffect(() => {
    lastPathname = pathname;
  }, [pathname]);

  return (
    <>
      {isRouteChange && !reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] bg-ink"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          animate={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.58, ease: EASE.expo }}
        >
          <span className="absolute inset-x-0 bottom-0 h-px bg-shu/80" />
        </motion.div>
      )}

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: isRouteChange ? 0.55 : 0.65,
          ease: EASE.expo,
          delay: isRouteChange ? 0.06 : 0,
        }}
      >
        {children}
      </motion.div>
    </>
  );
}
