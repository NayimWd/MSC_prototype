import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { exams, type Marksheet } from "@/data/results";
import { classLabel, shiftLabels, subjects } from "@/data/subjects";
import type { Lang } from "@/lib/i18n";
import { num } from "@/lib/utils";

export function MarksheetView({ sheet, lang }: { sheet: Marksheet; lang: Lang }) {
  const exam = exams.find((e) => e.id === sheet.examId);
  const s = sheet.student;
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);

  return (
    <Card className="overflow-hidden print:border-0 print:shadow-none">
      <div className="border-b border-border bg-primary/5 p-6 text-center">
        <Image
          src="/logo.jpg"
          alt=""
          width={72}
          height={72}
          unoptimized
          className="mx-auto mb-3 size-[72px] rounded-xl bg-white object-contain"
        />
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          {L("Independent Model School & College, Bogura", "ইনডিপেনডেন্ট মডেল স্কুল এ্যান্ড কলেজ, বগুড়া")}
        </p>
        <h2 className="mt-1 text-xl font-bold">{exam?.name[lang]}</h2>
        <p className="text-sm text-muted-foreground">{L("Academic transcript", "একাডেমিক ট্রান্সক্রিপ্ট")}</p>
      </div>

      <CardContent className="space-y-6 p-6">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-3">
          {[
            [L("Name", "নাম"), s.name[lang]],
            [L("Student ID", "শিক্ষার্থী আইডি"), s.id],
            [L("Class", "শ্রেণি"), classLabel(s.classNo, lang)],
            [L("Section", "শাখা"), s.section],
            [L("Roll", "রোল"), num(s.roll, lang)],
            [L("Shift", "শিফট"), shiftLabels[s.shift][lang]],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted text-left text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">{L("Subject", "বিষয়")}</th>
                <th className="px-4 py-3 text-right font-medium">{L("Marks", "নম্বর")}</th>
                <th className="px-4 py-3 text-right font-medium">{L("Grade", "গ্রেড")}</th>
                <th className="px-4 py-3 text-right font-medium">{L("Point", "পয়েন্ট")}</th>
              </tr>
            </thead>
            <tbody>
              {sheet.rows.map((r) => (
                <tr key={r.key} className="border-t border-border">
                  <td className="px-4 py-3">{subjects[r.key].name[lang]}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{num(r.marks, lang)}</td>
                  <td className="px-4 py-3 text-right">
                    <Badge tone={r.point === 0 ? "danger" : "primary"}>{r.grade}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{num(r.point.toFixed(2), lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            [L("Total marks", "মোট নম্বর"), num(sheet.total, lang)],
            ["GPA", num(sheet.gpa.toFixed(2), lang)],
            [L("Grade", "গ্রেড"), sheet.grade],
            [
              L("Class position", "শ্রেণি অবস্থান"),
              sheet.classPosition ? `${num(sheet.classPosition, lang)} / ${num(sheet.classSize, lang)}` : "—",
            ],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-muted p-4 text-center">
              <p className="text-xs text-muted-foreground">{k}</p>
              <p className="mt-1 text-xl font-bold">{v}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Badge tone={sheet.passed ? "success" : "danger"} className="px-5 py-1.5 text-sm">
            {sheet.passed ? L("PASSED", "উত্তীর্ণ") : L("FAILED", "অনুত্তীর্ণ")}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
