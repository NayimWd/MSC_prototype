import Link from "next/link";
import { cn } from "@/lib/utils";

export type Chip = { label: string; href: string; active: boolean };

export function FilterChips({ label, chips }: { label?: string; chips: Chip[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {label ? <span className="text-sm font-medium text-muted-foreground">{label}</span> : null}
      {chips.map((chip) => (
        <Link
          key={chip.label + chip.href}
          href={chip.href}
          scroll={false}
          aria-current={chip.active ? "true" : undefined}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
            chip.active
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground hover:bg-muted",
          )}
        >
          {chip.label}
        </Link>
      ))}
    </div>
  );
}
