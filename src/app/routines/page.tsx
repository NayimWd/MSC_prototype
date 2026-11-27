import type { Metadata } from "next";
import { getDict } from "@/lib/lang-server";
import { getRoutine, teacherName } from "@/lib/api";
import { dayFromDate, dayLabels, days, type Day } from "@/data/routines";
import { classLabel, classNumbers, sections, subjects } from "@/data/subjects";
import { Container, PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FilterChips } from "@/components/shared/filter-chips";
import { PrintButton } from "@/components/shared/print-button";
import { href, num } from "@/lib/utils";

export const metadata: Metadata = { title: "Class routine" };

type SP = Promise<{ class?: string; section?: string; day?: string }>;

export default async function RoutinesPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { lang, t } = await getDict();
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);

  const classNo = classNumbers.find((c) => String(c) === sp.class) ?? 8;
  const section = sections.find((s) => s === sp.section) ?? "A";
  const today = dayFromDate(new Date());
  const dayParam = sp.day === "all" ? "all" : days.find((d) => d === sp.day);
  const selected: Day | "all" = dayParam ?? today ?? "sun";

  const routine = await getRoutine(classNo, section);
  const visible = selected === "all" ? routine : routine.filter((r) => r.day === selected);

  const params = { class: classNo, section };

  return (
    <Container className="py-10">
      <PageHeader
        title={t.nav.routines}
        description={L(
          "Daily class schedule with teacher names. Today's classes are highlighted.",
          "শিক্ষকের নামসহ দৈনিক ক্লাস রুটিন। আজকের ক্লাস আলাদা করে দেখানো হয়েছে।",
        )}
        actions={<PrintButton />}
      />

      <div className="no-print mb-6 space-y-4">
        <FilterChips
          label={t.common.class}
          chips={classNumbers.map((c) => ({
            label: num(c, lang),
            href: href("/routines", { class: c, section, day: selected }),
            active: c === classNo,
          }))}
        />
        <FilterChips
          label={t.common.section}
          chips={sections.map((s) => ({
            label: s,
            href: href("/routines", { class: classNo, section: s, day: selected }),
            active: s === section,
          }))}
        />
        <FilterChips
          chips={[
            ...days.map((d) => ({
              label: dayLabels[d][lang],
              href: href("/routines", { ...params, day: d }),
              active: selected === d,
            })),
            { label: L("Full week", "পুরো সপ্তাহ"), href: href("/routines", { ...params, day: "all" }), active: selected === "all" },
          ]}
        />
      </div>

      <h2 className="mb-4 text-lg font-semibold">
        {classLabel(classNo, lang)} · {t.common.section} {section}
      </h2>

      <div className={selected === "all" ? "grid gap-5 lg:grid-cols-2" : "grid gap-5"}>
        {visible.map((d) => {
          const isToday = d.day === today;
          return (
            <Card key={d.day} className={isToday ? "border-primary/60 ring-1 ring-primary/30" : undefined}>
              <CardContent className="p-0">
                <div className="flex items-center gap-2 border-b border-border px-5 py-3">
                  <h3 className="font-semibold">{dayLabels[d.day][lang]}</h3>
                  {isToday ? <Badge tone="accent">{t.common.today}</Badge> : null}
                </div>
                <ul className="divide-y divide-border">
                  {d.slots.map((s) => (
                    <li key={s.period} className="flex items-center gap-4 px-5 py-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                        {num(s.period, lang)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium">{subjects[s.subject].name[lang]}</p>
                        <p className="truncate text-sm text-muted-foreground">{teacherName(s.teacherId)?.[lang]}</p>
                      </div>
                      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                        {num(s.start, lang)}–{num(s.end, lang)}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {selected !== "all" && today === null ? (
        <p className="mt-4 text-sm text-muted-foreground">
          {L("Showing Sunday because the school is closed today.", "আজ বন্ধের দিন, তাই রবিবারের রুটিন দেখানো হচ্ছে।")}
        </p>
      ) : null}
    </Container>
  );
}
