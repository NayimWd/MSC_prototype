"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useLang } from "@/components/providers/language-provider";
import { ThemeToggle } from "./theme-toggle";
import { LangToggle } from "./lang-toggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { t } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/notices", label: t.nav.notices },
    { href: "/results", label: t.nav.results },
    { href: "/routines", label: t.nav.routines },
    { href: "/academics", label: t.nav.academics },
    { href: "/teachers", label: t.nav.teachers },
    { href: "/students", label: t.nav.students },
    { href: "/leadership", label: t.nav.leadership },
  ];

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/logo.jpg"
            alt=""
            width={40}
            height={40}
            unoptimized
            priority
            className="size-10 shrink-0 rounded-xl bg-white object-contain"
          />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-bold sm:text-base">{t.schoolName}</span>
            <span className="block text-xs text-muted-foreground">{t.city}</span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 xl:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted",
                isActive(link.href) ? "bg-primary/10 text-primary" : "text-muted-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-2">
          <LangToggle />
          <ThemeToggle />
          <button
            type="button"
            className="grid size-9 place-items-center rounded-xl border border-border bg-card xl:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-border bg-background px-4 py-3 xl:hidden" aria-label="Mobile">
          <ul className="grid grid-cols-2 gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-xl px-3 py-3 text-sm font-medium",
                    isActive(link.href) ? "bg-primary/10 text-primary" : "bg-muted text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
