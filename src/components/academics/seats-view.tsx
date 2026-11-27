import { Percent, UserCheck, UserPlus, Users } from "lucide-react";
import { seatRows, seatStatus, seatStatusLabels, type SeatStatus } from "@/data/academics";
import { classLabel, classNumbers } from "@/data/subjects";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { num } from "@/lib/utils";
import type { Lang } from "@/lib/i18n";

const statusTone: Record<SeatStatus, "success" | "warning" | "neutral"> = {
  open: "success",
  few: "warning",
  full: "neutral",
};

function Bar({ value, max }: { value: number; max: number }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2 overflow-hidden rounded-full bg-muted"
    >
      <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function SeatsView({ lang }: { lang: Lang }) {
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);

  const capacity = seatRows.reduce((s, r) => s + r.capacity, 0);
  const filled = seatRows.reduce((s, r) => s + r.filled, 0);
  const vacant = capacity - filled;
  const rate = Math.round((filled / capacity) * 100);

  const tiles = [
    { label: L("Total seats", "মোট আসন"), value: num(capacity, lang), icon: Users },
    { label: L("Filled", "পূর্ণ হয়েছে"), value: num(filled, lang), icon: UserCheck },
    { label: L("Still to fill", "পূরণের বাকি"), value: num(vacant, lang), icon: UserPlus },
    { label: L("Fill rate", "পূরণের হার"), value: `${num(rate, lang)}%`, icon: Percent },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map((t) => (
          <Card key={t.label} className="border-t-4 border-t-primary">
            <CardContent className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <t.icon className="size-5" />
              </span>
              <div>
                <p className="text-2xl font-bold">{t.value}</p>
                <p className="text-sm text-muted-foreground">{t.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {classNumbers.map((classNo) => {
          const rows = seatRows.filter((r) => r.classNo === classNo);
          const classVacant = rows.reduce((s, r) => s + (r.capacity - r.filled), 0);
          const status = seatStatus(classVacant);
          return (
            <Card key={classNo}>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold">{classLabel(classNo, lang)}</h3>
                  <Badge tone={statusTone[status]}>{seatStatusLabels[status][lang]}</Badge>
                </div>
                {rows.map((r) => {
                  const left = r.capacity - r.filled;
                  return (
                    <div key={r.section} className="space-y-1.5">
                      <div className="flex items-baseline justify-between text-sm">
                        <span className="font-medium">
                          {L("Section", "শাখা")} {r.section}
                        </span>
                        <span className="text-muted-foreground">
                          {num(r.filled, lang)} / {num(r.capacity, lang)}
                        </span>
                      </div>
                      <Bar value={r.filled} max={r.capacity} />
                      <p className="text-xs text-muted-foreground">
                        {left > 0
                          ? lang === "bn"
                          ? `${num(left, lang)}টি আসন খালি`
                          : `${left} seats vacant`
                          : L("No seats left", "কোনো আসন খালি নেই")}
                      </p>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
