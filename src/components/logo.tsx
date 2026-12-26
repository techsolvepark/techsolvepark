/** The Tech Solve Park mark, redrawn point for point from the supplied PNG. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="355 217 384 383" className={className} aria-hidden="true" focusable="false">
      <path fill="var(--color-sky)" d="M355 425l85-55v229h-85zM453 285l87-68v382h-87z" />
      <path fill="var(--color-blue)" d="M540 217l87 68v314h-87zM640 370l85 55v174h-85z" />
      <path fill="var(--logo-gap)" d="M405 420l96 87 215-239 46 41-257 285-141-130z" />
      <path fill="var(--logo-check)" d="M396 431l106 97 213-237 23 21-234 261-130-120z" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wordmark-strong">TECHSOLVE</span> PARK
    </span>
  );
}
