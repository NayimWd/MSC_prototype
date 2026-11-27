"use client";

import { useEffect } from "react";
import { TriangleAlert } from "lucide-react";
import { Container } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";

export default function GlobalRouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="grid place-items-center py-24 text-center">
      <div className="flex flex-col items-center gap-4">
        <div className="grid size-16 place-items-center rounded-2xl bg-danger/10 text-danger">
          <TriangleAlert className="size-8" />
        </div>
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <p className="max-w-md text-muted-foreground">
          We could not load this page. Please try again. কিছু একটা সমস্যা হয়েছে, আবার চেষ্টা করুন।
        </p>
        <Button onClick={reset}>Try again</Button>
      </div>
    </Container>
  );
}
