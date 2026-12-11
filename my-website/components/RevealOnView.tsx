"use client";

import { useRef, type ReactNode } from "react";
import { useInView } from "framer-motion";

export default function RevealOnView({ children }: { children: ReactNode }) {
  const element = useRef<HTMLSpanElement>(null);
  const visible = useInView(element, { once: true, amount: 0.2 });

  return (
    <span ref={element} className="reveal-on-view" data-visible={visible || undefined}>
      {children}
    </span>
  );
}
