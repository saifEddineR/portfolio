"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

/**
 * Fades content in and lifts it 12px, once, as it enters the viewport.
 * CSS in globals.css shows it immediately for reduced motion or no JavaScript.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
