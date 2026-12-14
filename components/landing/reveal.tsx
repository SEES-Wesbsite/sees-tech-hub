"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const VARIANTS = {
  fade: { hidden: { opacity: 0 }, shown: { opacity: 1 } },
  slide: { hidden: { opacity: 0, y: 48 }, shown: { opacity: 1, y: 0 } },
};

// Fades (or slides and fades) content in once when it scrolls into view.
export function Reveal({
  children,
  variant = "fade",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  variant?: keyof typeof VARIANTS;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={VARIANTS[variant]}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: variant === "fade" ? 0.9 : 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
