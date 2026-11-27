"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Award, CalendarClock, GraduationCap, Sparkles } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const icons = {
  admission: GraduationCap,
  results: Award,
  quality: Sparkles,
  routine: CalendarClock,
};

export type HeroSlide = {
  icon: keyof typeof icons;
  tag: string;
  title: string;
  text: string;
  cta: string;
  href: string;
};

const INTERVAL_MS = 6000;

/** Rotating marketing banner. All slides share one grid cell, so the height never jumps. */
export function HeroBanner({ slides, dotsLabel }: { slides: HeroSlide[]; dotsLabel: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, index, slides.length]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="grid">
        {slides.map((s, i) => {
          const Icon = icons[s.icon];
          const active = i === index;
          return (
            <div
              key={s.href + s.tag}
              aria-hidden={!active}
              inert={!active}
              className={cn(
                "col-start-1 row-start-1 transition-all duration-500",
                active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
              )}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-semibold backdrop-blur">
                <Icon className="size-4 text-accent" />
                {s.tag}
              </span>
              <p className="mt-4 text-2xl font-bold leading-snug sm:text-3xl">{s.title}</p>
              <p className="mt-3 max-w-xl text-white/85">{s.text}</p>
              <div className="mt-6">
                <Link
                  href={s.href}
                  className={buttonStyles("ghost", "md", "bg-white text-secondary hover:bg-white/90")}
                >
                  {s.cta}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-2" role="group" aria-label={dotsLabel}>
        {slides.map((s, i) => (
          <button
            key={s.href + s.tag}
            type="button"
            aria-label={`${dotsLabel} ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "relative h-2 rounded-full transition-all before:absolute before:-inset-2 before:content-['']",
              i === index ? "w-8 bg-accent" : "w-2 bg-white/40 hover:bg-white/70",
            )}
          />
        ))}
      </div>
    </div>
  );
}
