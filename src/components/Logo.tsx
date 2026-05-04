import { cn } from "@/lib/utils";

export function Logo({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <div
      className={cn("flex items-center gap-3 select-none", className)}
      aria-label="WP Ventures"
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="20" cy="20" r="19.25" stroke="currentColor" strokeOpacity="0.4" strokeWidth="0.5" />
        <path
          d="M6 26 L13 14 L18 22 L22 16 L27 24 L34 12"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="32" r="0.9" fill="currentColor" />
      </svg>
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className="font-serif text-lg tracking-wide">
            WP <span className="text-steel-light">Ventures</span>
          </span>
          <span className="mt-1 text-[9px] uppercase tracking-ultra text-steel-light/60">
            Winter Park · Colorado
          </span>
        </div>
      )}
    </div>
  );
}
