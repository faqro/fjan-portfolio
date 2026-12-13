import { useEffect, useState } from "react";

/* eslint-disable react/prop-types */
const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Types out segments with a keyboard-like cadence. Untyped characters stay in
// the layout (transparent) so the surrounding content never shifts.
export default function Typewriter({
  segments,
  start = true,
  speed = 55,
  delay = 0,
  onDone,
  as: Tag = "span",
  className,
}) {
  const total = segments.reduce((n, s) => n + s.text.length, 0);
  const [count, setCount] = useState(() => (prefersReducedMotion() ? total : 0));
  const [done, setDone] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (done && count >= total) {
      onDone?.();
      return undefined;
    }
    if (!start) return undefined;

    let timer;
    const step = (n) => {
      if (n >= total) {
        setCount(total);
        setDone(true);
        return;
      }
      setCount(n + 1);
      const ch = segments.flatMap((s) => s.text.split(""))[n];
      const jitter = Math.random() * speed * 0.6;
      const pause = ch === "." || ch === "," ? speed * 3 : 0;
      timer = setTimeout(() => step(n + 1), speed + jitter + pause);
    };
    timer = setTimeout(() => step(count), count === 0 ? delay : speed);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start, done]);

  let offset = 0;
  const caretVisible = start && !done;
  const label = segments.map((s) => s.text).join("");

  return (
    <Tag className={className} aria-label={label}>
      <span aria-hidden="true">
        {segments.map((seg, i) => {
          const typedLen = Math.max(0, Math.min(seg.text.length, count - offset));
          const typed = seg.text.slice(0, typedLen);
          const rest = seg.text.slice(typedLen);
          const isCaretHere = caretVisible && count >= offset && count <= offset + seg.text.length &&
            (count < offset + seg.text.length || i === segments.length - 1);
          offset += seg.text.length;
          return (
            <span key={i} className={seg.className}>
              {typed}
              {isCaretHere && <span className="typewriter-caret" />}
              <span className="invisible">{rest}</span>
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
