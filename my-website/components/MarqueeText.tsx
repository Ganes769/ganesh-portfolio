"use client";

import { motion } from "framer-motion";

interface MarqueeTextProps {
  text: string;
  speed?: number;
  className?: string;
}

export default function MarqueeText({
  text,
  speed = 40,
  className = "",
}: MarqueeTextProps) {
  const repeated = Array(6).fill(text);

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="inline-flex gap-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
      >
        {[...repeated, ...repeated].map((t, i) => (
          <span key={i} className="shrink-0 inline-flex items-center gap-8">
            {t}
            <span className="text-orange mx-2">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
