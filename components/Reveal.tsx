"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

type Direction = "up" | "left" | "right" | "scale";

/**
 * Reveals its children once they scroll into view, using an IntersectionObserver.
 * Lightweight and dependency-free — the actual motion lives in `.reveal` CSS.
 * Respects `prefers-reduced-motion` (the CSS neutralises the transform there).
 */
export default function Reveal({
  children,
  as,
  className = "",
  direction = "up",
  delay = 0,
  once = false,
}: {
  children: ReactNode;
  /** Element to render as — defaults to a div. */
  as?: ElementType;
  className?: string;
  direction?: Direction;
  /** Stagger in milliseconds before the reveal transition starts. */
  delay?: number;
  /** Re-run every time it enters the viewport (default), or only the first time. */
  once?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const Tag = (as ?? "div") as ElementType;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setShown(false);
        }
      },
      // threshold 0 (not a ratio like 0.15) so elements taller than the
      // viewport still count as "visible" — a ratio threshold is unreachable
      // for very tall content and would leave it stuck hidden (opacity 0).
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${direction} ${shown ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
