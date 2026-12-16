import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Odoo-style pill button: transparent with a 2px lime border and a lime circle
 * holding an up-right arrow. On hover the pill fills lime, the label turns dark
 * and the arrow rotates (handled in globals.css `.btn-pill`).
 *
 * Renders an internal `<Link>` by default, or an external `<a>` when `external`.
 */
export default function PillButton({
  href,
  children,
  external = false,
  className = "",
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}) {
  const inner = (
    <>
      <span>{children}</span>
      <span className="btn-pill__icon" aria-hidden="true">
        <ArrowUpRight />
      </span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={`btn-pill ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={`btn-pill ${className}`}>
      {inner}
    </Link>
  );
}

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}
