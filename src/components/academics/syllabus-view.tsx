import { rangeLabel, syllabusForClass, termLabels } from "@/data/academics";
import { classLabel, subjects } from "@/data/subjects";
import { ViewCard } from "./view-card";
import type { Lang } from "@/lib/i18n";

export function SyllabusView({ classNo, lang }: { classNo: number; lang: Lang }) {
  const rows = syllabusForClass(classNo);

  return (
    <ViewCard title={`${classLabel(classNo, lang)} — ${lang === "bn" ? "সিলেবাস" : "Syllabus"}`}>
      <ul className="divide-y divide-border">
        {rows.map((row) => (
          <li key={row.subject} className="grid gap-3 px-5 py-4 md:grid-cols-[1.2fr_1fr_1fr_1fr] md:items-center">
            <p className="font-semibold">{subjects[row.subject].name[lang]}</p>
            <div className="grid grid-cols-3 gap-3 md:contents">
              {row.terms.map((range, i) => (
                <div key={i}>
                  <p className="text-xs font-medium text-muted-foreground">{termLabels[i][lang]}</p>
                  <p className="text-sm">{rangeLabel(range, lang)}</p>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </ViewCard>
  );
}
