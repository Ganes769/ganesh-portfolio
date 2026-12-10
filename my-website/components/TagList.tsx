"use client";

import { motion, useReducedMotion } from "framer-motion";

interface TagListProps {
  items: string[];
  label: string;
  className?: string;
}

const enter = {
  arrived: (index: number) => ({
    y: [3, -1, 0],
    backgroundColor: ["#fbe4d8", "#ffd1bd", "#fbe4d8"],
    transition: { duration: 0.48, delay: Math.min(index, 7) * 0.045 },
  }),
};

export default function TagList({ items, label, className = "" }: TagListProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.ul className={`portfolio-tags ${className}`} aria-label={label}
      initial={false} whileInView={reduceMotion ? undefined : "arrived"} viewport={{ once: true }}>
      {items.map((tag, index) => (
        <motion.li key={tag} custom={index} variants={enter}>{tag}</motion.li>
      ))}
    </motion.ul>
  );
}
