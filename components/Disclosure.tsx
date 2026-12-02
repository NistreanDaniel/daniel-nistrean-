"use client";

import { ChevronDown } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { useId, useState, type ReactNode } from "react";

export const SPRING = { type: "spring", stiffness: 420, damping: 36, mass: 0.9 } as const;

/**
 * Collapsible content with an iOS-style "Show N more" row.
 * Hidden content stays in the HTML (SEO, Ctrl+F) but is inert while collapsed.
 */
export function Disclosure({
  children,
  moreLabel,
  lessLabel,
}: {
  children: ReactNode;
  moreLabel: string;
  lessLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        id={id}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ height: SPRING, opacity: { duration: open ? 0.25 : 0.15 } }}
        className="overflow-hidden"
        inert={!open}
        aria-hidden={!open}
      >
        {children}
      </motion.div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="press -mx-4 mt-1 flex w-[calc(100%+2rem)] items-center justify-between px-4 py-2 text-[15px] font-medium text-tint"
      >
        {open ? lessLabel : moreLabel}
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={SPRING} className="grid">
          <ChevronDown className="h-4 w-4" strokeWidth={2.5} />
        </motion.span>
      </button>
    </MotionConfig>
  );
}
