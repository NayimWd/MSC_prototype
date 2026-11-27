"use client";

import { useLang } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";

export function LangToggle() {
  const { lang, setLang } = useLang();

  return (
    <div
      role="group"
      aria-label="Language"
      className="flex h-9 items-center rounded-xl border border-border bg-card p-0.5 text-xs font-semibold"
    >
      {(["en", "bn"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={cn(
            "h-full rounded-[10px] px-2.5 transition-colors",
            lang === code ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {code === "en" ? "EN" : "বাংলা"}
        </button>
      ))}
    </div>
  );
}
