import { examsPerYear, feesByClass, taka, yearlyEstimate } from "@/data/academics";
import { classLabel, classNumbers } from "@/data/subjects";
import { Card } from "@/components/ui/card";
import { ViewCard } from "./view-card";
import { cn, num } from "@/lib/utils";
import type { Lang } from "@/lib/i18n";

export function FeesView({ classNo, lang }: { classNo: number; lang: Lang }) {
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const f = feesByClass[classNo];

  const rows = [
    { label: L("Admission fee", "ভর্তি ফি"), note: L("One time", "একবার"), amount: f.admission },
    { label: L("Session charge", "সেশন চার্জ"), note: L("Every year", "প্রতি বছর"), amount: f.session },
    { label: L("Tuition fee", "টিউশন ফি"), note: L("Every month", "প্রতি মাস"), amount: f.tuition },
    {
      label: L("Exam fee", "পরীক্ষার ফি"),
      note: L(`Each term (${examsPerYear} a year)`, `প্রতি পরীক্ষায় (বছরে ${num(examsPerYear, lang)}টি)`),
      amount: f.exam,
    },
    { label: L("ICT / lab fee", "আইসিটি / ল্যাব ফি"), note: L("Every month", "প্রতি মাস"), amount: f.ict },
  ];

  return (
    <div className="space-y-6">
      <ViewCard title={`${classLabel(classNo, lang)} — ${L("Fee structure", "ফি কাঠামো")}`}>
        <ul className="divide-y divide-border">
          {rows.map((r) => (
            <li key={r.label} className="flex items-center justify-between gap-4 px-5 py-3.5">
              <div>
                <p className="font-semibold">{r.label}</p>
                <p className="text-sm text-muted-foreground">{r.note}</p>
              </div>
              <p className="text-lg font-bold">{taka(r.amount, lang)}</p>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-4 border-t-2 border-t-accent bg-muted px-5 py-4">
          <div>
            <p className="font-bold">{L("Estimated cost for one year", "এক বছরের আনুমানিক খরচ")}</p>
            <p className="text-sm text-muted-foreground">
              {L("Without the one-time admission fee", "এককালীন ভর্তি ফি ছাড়া")}
            </p>
          </div>
          <p className="text-xl font-bold text-primary">{taka(yearlyEstimate(f), lang)}</p>
        </div>
      </ViewCard>

      <Card className="overflow-hidden">
        <h2 className="border-b border-border px-5 py-3.5 font-bold">{L("Compare all classes", "সব শ্রেণির তুলনা")}</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted text-left text-muted-foreground">
                <th className="px-5 py-2.5 font-medium">{L("Class", "শ্রেণি")}</th>
                <th className="px-3 py-2.5 font-medium">{L("Monthly tuition", "মাসিক টিউশন")}</th>
                <th className="px-3 py-2.5 font-medium">{L("Exam fee", "পরীক্ষার ফি")}</th>
                <th className="px-5 py-2.5 font-medium">{L("Per year", "বছরে")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {classNumbers.map((c) => (
                <tr key={c} className={cn(c === classNo && "bg-primary/5 font-semibold")}>
                  <td className="px-5 py-2.5">{classLabel(c, lang)}</td>
                  <td className="px-3 py-2.5">{taka(feesByClass[c].tuition, lang)}</td>
                  <td className="px-3 py-2.5">{taka(feesByClass[c].exam, lang)}</td>
                  <td className="px-5 py-2.5">{taka(yearlyEstimate(feesByClass[c]), lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
