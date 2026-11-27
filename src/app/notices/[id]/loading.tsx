import { Container } from "@/components/ui/page-header";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <Container className="max-w-3xl py-10">
      <Skeleton className="mb-6 h-9 w-24" />
      <div className="rounded-2xl border border-border bg-card p-8">
        <Skeleton className="mb-4 h-5 w-40" />
        <Skeleton className="mb-6 h-8 w-4/5" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </div>
    </Container>
  );
}
