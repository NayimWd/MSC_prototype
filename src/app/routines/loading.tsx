import { Container } from "@/components/ui/page-header";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <Container className="py-10">
      <Skeleton className="mb-3 h-8 w-44" />
      <Skeleton className="mb-8 h-4 w-96 max-w-full" />
      <div className="mb-6 space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex gap-2">
            {Array.from({ length: 6 }).map((__, j) => (
              <Skeleton key={j} className="h-9 w-16 rounded-full" />
            ))}
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-border bg-card p-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 border-b border-border py-3 last:border-0">
            <Skeleton className="size-9" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-3 w-1/4" />
            </div>
            <Skeleton className="h-3 w-20" />
          </div>
        ))}
      </div>
    </Container>
  );
}
