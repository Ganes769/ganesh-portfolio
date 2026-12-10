"use client";

import { Fragment, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export default function TypeOnView({ text, delay = 0 }: { text: string; delay?: number }) {
  const element = useRef<HTMLSpanElement>(null);
  const visible = useInView(element, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const secondsPerLetter = 0.022;

  return (
    <span ref={element} className="typed-text">
      <span>{text}</span>
      <span aria-hidden="true">
        {Array.from(text.matchAll(/\S+|\s+/g), ({ 0: token, index }) =>
          token.trim() ? (
            <motion.span
              className="typed-word"
              key={index}
              initial={{ maskPosition: "100% 0%" }}
              animate={{ maskPosition: visible || reduceMotion ? "0% 0%" : "100% 0%" }}
              transition={{
                delay: reduceMotion ? 0 : delay + index * secondsPerLetter,
                duration: reduceMotion ? 0 : (token.length + 1) * secondsPerLetter,
                ease: "linear",
              }}
            >
              {token}
            </motion.span>
          ) : <Fragment key={index}>{token}</Fragment>
        )}
      </span>
    </span>
  );
}
