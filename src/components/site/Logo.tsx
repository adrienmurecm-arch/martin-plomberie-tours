import { cn } from "@/lib/utils";

export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 64 64" className="size-9 shrink-0" aria-hidden="true">
        <rect
          width="64"
          height="64"
          rx="14"
          className={onDark ? "fill-primary-foreground/10" : "fill-primary"}
        />
        <path
          d="M32 12c8 10 14 17 14 25a14 14 0 0 1-28 0c0-8 6-15 14-25z"
          className="fill-accent"
        />
        <path
          d="M26 38a6 6 0 0 0 6 6"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          className="stroke-primary-foreground"
        />
      </svg>
      <span className="font-display text-lg font-extrabold tracking-tight whitespace-nowrap">
        Martin <span className="text-accent">Plomberie</span>
      </span>
    </span>
  );
}
