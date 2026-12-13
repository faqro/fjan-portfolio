import { useEffect, useRef } from "react";

const MODES = ["default", "link", "text", "grab", "zoom", "disabled"];

const SELECTORS = [
  ["disabled", ':disabled, [aria-disabled="true"], .cursor-not-allowed'],
  ["text", 'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]), textarea, [contenteditable="true"]'],
  ["zoom", ".cursor-zoom-in, .cursor-zoom-out"],
  ["grab", ".cursor-grab, .cursor-grabbing"],
  ["link", 'a[href], button, summary, select, label, [role="button"], [role="tab"], .cursor-pointer'],
];

const modeFor = (el) => {
  if (!el) return "default";
  for (const [mode, selector] of SELECTORS) {
    if (el.closest(selector)) return mode;
  }
  return "default";
};
export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const ring = ringRef.current;
    const dot = dotRef.current;
    root.classList.add("has-custom-cursor");

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let mode = "default";
    let raf = 0;
    let visible = false;

    const setMode = (next) => {
      if (next === mode) return;
      mode = next;
      MODES.forEach((m) => ring.classList.toggle(`cursor-${m}`, m === next));
    };

    const tick = () => {
      const ease = reduceMotion ? 1 : 0.18;
      pos.x += (target.x - pos.x) * ease;
      pos.y += (target.y - pos.y) * ease;
      ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        pos.x = e.clientX;
        pos.y = e.clientY;
        ring.classList.add("cursor-visible");
        dot.classList.add("cursor-visible");
      }
      const el = e.target instanceof Element ? e.target : null;
      setMode(modeFor(el));
    };

    const onDown = () => ring.classList.add("cursor-pressed");
    const onUp = () => ring.classList.remove("cursor-pressed");
    const onLeave = () => {
      visible = false;
      ring.classList.remove("cursor-visible");
      dot.classList.remove("cursor-visible");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true">
        <div className="custom-cursor-ring-inner" />
      </div>
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true">
        <div className="custom-cursor-dot-inner" />
      </div>
    </>
  );
}
