import type { HTMLAttributes } from "react";

/**
 * A hand-drawn-feeling lime wavy line that continuously flows sideways, drawn
 * by us (not copied from Odoo). Used under the active nav link and the last
 * words of the hero heading. The wave itself is a tiling SVG background that
 * scrolls in `.wavy-underline` (see globals.css); it freezes for reduced-motion.
 */
export default function WavyUnderline({
  className = "",
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      aria-hidden="true"
      className={`wavy-underline ${className}`}
      {...props}
    />
  );
}
