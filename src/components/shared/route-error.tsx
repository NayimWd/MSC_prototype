"use client";

import { useEffect } from "react";
import { TriangleAlert } from "lucide-react";
import { Container } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/providers/language-provider";

export function RouteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { lang } = useLang();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="py-20">
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border border-border bg-card p-8 text-center">
        <div className="grid size-12 place-items-center rounded-full bg-danger/10 text-danger">
          <TriangleAlert className="size-6" />
        </div>
        <h2 className="text-lg font-semibold">
          {lang === "bn" ? "এই অংশটি লোড করা যায়নি" : "This section could not be loaded"}
        </h2>
        <p className="text-sm text-muted-foreground">
          {lang === "bn" ? "অনুগ্রহ করে আবার চেষ্টা করুন।" : "Please try again in a moment."}
        </p>
        <Button onClick={reset}>{lang === "bn" ? "আবার চেষ্টা করুন" : "Try again"}</Button>
      </div>
    </Container>
  );
}
