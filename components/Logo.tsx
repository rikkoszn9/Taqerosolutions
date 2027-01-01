/** Mark: a T drawn as a workflow, with one line splitting off to a node. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 28 28" className="size-7" aria-hidden="true">
        <path
          d="M3 6h22M14 6v15"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="14" cy="23" r="4" fill="#2f5bff" />
      </svg>
      <span className="whitespace-nowrap font-display text-lg font-semibold tracking-tight">
        Taqero <span className="hidden font-normal min-[350px]:inline">Solutions</span>
      </span>
    </span>
  );
}
