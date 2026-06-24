import { useEffect, useRef, useState } from "react";

const RING_LERP = 0.12;
const DOT_LERP = 0.28;

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], input, textarea, select, label, summary";

export default function SmoothCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const dot = useRef({ x: 0, y: 0 });
  const hasMoved = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    updateEnabled();
    finePointer.addEventListener("change", updateEnabled);
    reducedMotion.addEventListener("change", updateEnabled);

    return () => {
      finePointer.removeEventListener("change", updateEnabled);
      reducedMotion.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };

      if (!hasMoved.current) {
        hasMoved.current = true;
        ring.current = { x: e.clientX, y: e.clientY };
        dot.current = { x: e.clientX, y: e.clientY };
      }

      setVisible(true);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => {
      if (hasMoved.current) setVisible(true);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      setHovering(!!target.closest(INTERACTIVE_SELECTOR));
    };

    let rafId = 0;

    const animate = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * RING_LERP;
      ring.current.y += (mouse.current.y - ring.current.y) * RING_LERP;
      dot.current.x += (mouse.current.x - dot.current.x) * DOT_LERP;
      dot.current.y += (mouse.current.y - dot.current.y) * DOT_LERP;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.current.x}px, ${dot.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseover", onMouseOver);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseover", onMouseOver);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 z-[9999] pointer-events-none rounded-full border border-slate-700/35 bg-slate-700/[0.04] transition-[width,height,opacity,border-color,background-color] duration-300 ease-out will-change-transform ${
          hovering ? "h-11 w-11 border-slate-800/50 bg-slate-700/[0.08]" : "h-9 w-9"
        } ${visible ? "opacity-100" : "opacity-0"}`}
        aria-hidden
      />
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 z-[9999] pointer-events-none rounded-full bg-slate-800 transition-[width,height,opacity] duration-200 ease-out will-change-transform ${
          hovering ? "h-1.5 w-1.5 opacity-0" : "h-1.5 w-1.5 opacity-90"
        } ${visible ? "" : "opacity-0"}`}
        aria-hidden
      />
    </>
  );
}
