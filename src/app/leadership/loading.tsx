import { Container } from "@/components/ui/page-header";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <Container className="max-w-4xl py-10">
      <Skeleton className="mb-3 h-8 w-72 max-w-full" />
      <Skeleton className="mb-8 h-4 w-64" />
      {Array.from({ length: 2 }).map((_, i) => (
        <div key={i} className="mb-8 rounded-2xl border border-border bg-card p-8">
          <div className="mb-6 flex items-center gap-4">
            <Skeleton className="size-16 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-6 w-2/3" />
            </div>
          </div>
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      ))}
    </Container>
  );
}
