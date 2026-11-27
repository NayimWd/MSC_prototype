import { BookOpen } from "lucide-react";
import { booksForClass } from "@/data/academics";
import { classLabel, subjects } from "@/data/subjects";
import { Badge } from "@/components/ui/badge";
import { ViewCard } from "./view-card";
import { num } from "@/lib/utils";
import type { Lang } from "@/lib/i18n";

export function BooksView({ classNo, lang }: { classNo: number; lang: Lang }) {
  const books = booksForClass(classNo);
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);

  return (
    <ViewCard
      title={`${classLabel(classNo, lang)} — ${L("Book list", "বইয়ের তালিকা")}`}
      aside={
        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
          {lang === "bn" ? `${num(books.length, lang)}টি বই` : `${books.length} books`}
        </span>
      }
    >
      <ul className="divide-y divide-border">
        {books.map((b) => (
          <li key={b.subject} className="flex items-center gap-3 px-5 py-3.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <BookOpen className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold leading-snug">{subjects[b.subject].name[lang]}</p>
              <p className="text-sm text-muted-foreground">{b.title[lang]}</p>
            </div>
            <Badge>{b.publisher}</Badge>
          </li>
        ))}
      </ul>
    </ViewCard>
  );
}
