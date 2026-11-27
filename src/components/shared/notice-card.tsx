import Link from "next/link";
import { CalendarDays, Paperclip, Pin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { categoryLabels, type Notice } from "@/data/notices";
import type { Lang } from "@/lib/i18n";
import { cn, formatDate } from "@/lib/utils";

export function NoticeCard({ notice, lang, pinnedLabel }: { notice: Notice; lang: Lang; pinnedLabel: string }) {
  return (
    <Link
      href={`/notices/${notice.id}`}
      className={cn(
        "group block rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md",
        notice.urgent && "border-l-4 border-l-danger",
      )}
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge tone={notice.category === "admission" ? "accent" : "primary"}>{categoryLabels[notice.category][lang]}</Badge>
        {notice.urgent ? <Badge tone="danger">{lang === "bn" ? "জরুরি" : "Urgent"}</Badge> : null}
        {notice.pinned ? (
          <Badge tone="accent">
            <Pin className="size-3" />
            {pinnedLabel}
          </Badge>
        ) : null}
        <span className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarDays className="size-3.5" />
          {formatDate(notice.date, lang)}
        </span>
      </div>
      <h3 className="font-semibold leading-snug group-hover:text-primary">{notice.title[lang]}</h3>
      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{notice.body[lang]}</p>
      {notice.attachment ? (
        <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Paperclip className="size-3.5" />
          {notice.attachment.name}
        </p>
      ) : null}
    </Link>
  );
}
