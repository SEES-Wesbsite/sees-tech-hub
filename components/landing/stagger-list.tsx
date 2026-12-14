"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

const list: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

// Reveals each item a beat after the previous one when the list scrolls into view.
export function StaggerList({
  items,
  label,
  className = "",
  itemClassName = "",
}: {
  items: string[];
  label: string;
  className?: string;
  itemClassName?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <ul aria-label={label} className={className}>
        {items.map((text) => (
          <li key={text} className={itemClassName}>
            {text}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <motion.ul
      aria-label={label}
      className={className}
      variants={list}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
    >
      {items.map((text) => (
        <motion.li key={text} variants={item} className={itemClassName}>
          {text}
        </motion.li>
      ))}
    </motion.ul>
  );
}
