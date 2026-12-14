"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

// Tilts content back in 3D space and brings it forward to flat as it scrolls into view.
export function DepthReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });

  const rotateX = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const z = useTransform(scrollYProgress, [0, 1], [-260, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0.35, 1]);

  return (
    <div ref={ref} className={`[perspective:1400px] ${className}`}>
      <motion.div
        style={reduceMotion ? undefined : { rotateX, z, y, opacity, transformOrigin: "50% 100%" }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
