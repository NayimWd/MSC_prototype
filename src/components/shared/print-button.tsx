"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/providers/language-provider";

export function PrintButton() {
  const { t } = useLang();
  return (
    <Button variant="outline" size="sm" onClick={() => window.print()}>
      <Printer className="size-4" />
      {t.common.print}
    </Button>
  );
}
