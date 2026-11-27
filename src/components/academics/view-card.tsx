import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";

/** Card with a brand-colored title band, shared by every academics tab. */
export function ViewCard({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-hero-from px-5 py-3.5 text-white">
        <div>
          <h2 className="font-bold">{title}</h2>
          <span className="mt-2 block h-0.5 w-10 rounded-full bg-accent" />
        </div>
        {aside}
      </div>
      {children}
    </Card>
  );
}
