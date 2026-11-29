"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { useLang } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";

const SHOW_AFTER = 400; // px scrolled before the button appears

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const getSnapshot = () => window.scrollY > SHOW_AFTER;
const getServerSnapshot = () => false;

export function BackToTop() {
  const { lang } = useLang();
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const label = lang === "bn" ? "উপরে যান" : "Back to top";

  function goTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <button
      type="button"
      onClick={goTop}
      aria-label={label}
      title={label}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn(
        "fixed bottom-5 right-5 z-40 grid size-11 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg ring-1 ring-black/5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent print:hidden",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <ArrowUp className="size-5" />
    </button>
  );
}
