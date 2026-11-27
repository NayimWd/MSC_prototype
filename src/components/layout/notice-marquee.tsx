"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export type TickerItem = { id: string; title: string; urgent: boolean };

const SPEED = 70; // pixels per second, so the pace feels the same on every screen

export function NoticeMarquee({
  items,
  label,
  urgentLabel,
  pauseLabel,
  playLabel,
}: {
  items: TickerItem[];
  label: string;
  urgentLabel: string;
  pauseLabel: string;
  playLabel: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  // Keep the scroll speed constant by sizing the duration to the measured width.
  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return;
    const update = () => track.style.setProperty("--ticker-duration", `${Math.max(15, group.offsetWidth / SPEED)}s`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(group);
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="no-print border-b border-border bg-primary text-primary-foreground">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-2 text-sm sm:px-6">
        <span className="shrink-0 rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-secondary">
          {label}
        </span>

        <div className="relative min-w-0 flex-1 overflow-hidden">
          <div
            ref={trackRef}
            className="animate-ticker flex w-max"
            style={paused ? { animationPlayState: "paused" } : undefined}
          >
            {[0, 1].map((copy) => (
              <div
                key={copy}
                ref={copy === 0 ? groupRef : undefined}
                aria-hidden={copy === 1 ? true : undefined}
                className="flex min-w-[100vw] shrink-0 items-center justify-around gap-8 whitespace-nowrap"
              >
                {items.map((item) => (
                  <span key={item.id} className="flex items-center gap-8">
                    <span className="flex items-center gap-2">
                      {item.urgent ? (
                        <span className="rounded bg-danger px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none text-danger-foreground">
                          {urgentLabel}
                        </span>
                      ) : null}
                      <Link
                        href={`/notices/${item.id}`}
                        tabIndex={copy === 1 ? -1 : undefined}
                        className="hover:underline"
                      >
                        {item.title}
                      </Link>
                    </span>
                    <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? playLabel : pauseLabel}
          className="grid size-7 shrink-0 place-items-center rounded-full hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
        </button>
      </div>
    </div>
  );
}
