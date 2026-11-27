import type { Metadata } from "next";
import { Search } from "lucide-react";
import { getDict } from "@/lib/lang-server";
import { getFailList, getMarksheet, getMeritList } from "@/lib/api";
import { exams, type Marksheet } from "@/data/results";
import { classLabel, classNumbers } from "@/data/subjects";
import { Container, PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { buttonStyles } from "@/components/ui/button";
import { FilterChips } from "@/components/shared/filter-chips";
import { MarksheetView } from "@/components/shared/marksheet-view";
import { PrintButton } from "@/components/shared/print-button";
import { href, num } from "@/lib/utils";
import type { Lang } from "@/lib/i18n";

export const metadata: Metadata = { title: "Results" };

type SP = Promise<{ exam?: string; class?: string; q?: string; view?: string }>;
type View = "marksheet" | "merit" | "fail";

function ListTable({ rows, lang, showPosition }: { rows: Marksheet[]; lang: Lang; showPosition: boolean }) {
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full text-sm">
        <thead className="bg-muted text-left text-muted-foreground">
          <tr>
            {showPosition ? <th className="px-4 py-3 font-medium">{L("Position", "অবস্থান")}</th> : null}
            <th className="px-4 py-3 font-medium">{L("Roll", "রোল")}</th>
            <th className="px-4 py-3 font-medium">{L("Name", "নাম")}</th>
            <th className="px-4 py-3 font-medium">{L("Section", "শাখা")}</th>
            <th className="px-4 py-3 text-right font-medium">{L("Total", "মোট")}</th>
            <th className="px-4 py-3 text-right font-medium">GPA</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((m) => (
            <tr key={m.student.id} className="border-t border-border">
              {showPosition ? (
                <td className="px-4 py-3">
                  <Badge tone={m.classPosition! <= 3 ? "accent" : "neutral"}>#{num(m.classPosition!, lang)}</Badge>
                </td>
              ) : null}
              <td className="px-4 py-3 tabular-nums">{num(m.student.roll, lang)}</td>
              <td className="px-4 py-3 font-medium">{m.student.name[lang]}</td>
              <td className="px-4 py-3">{m.student.section}</td>
              <td className="px-4 py-3 text-right tabular-nums">{num(m.total, lang)}</td>
              <td className="px-4 py-3 text-right tabular-nums">{num(m.gpa.toFixed(2), lang)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function ResultsPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { lang, t } = await getDict();
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);

  const exam = exams.find((e) => e.id === sp.exam)?.id ?? exams[0].id;
  const classNo = classNumbers.find((c) => String(c) === sp.class) ?? 8;
  const q = sp.q?.trim() ?? "";
  const view: View = sp.view === "merit" || sp.view === "fail" ? sp.view : "marksheet";

  const base = { exam, class: classNo, q: q || undefined };

  let content: React.ReactNode = null;

  if (view === "marksheet") {
    if (!q) {
      content = (
        <EmptyState
          title={L("Enter a roll number or student ID", "রোল নম্বর বা শিক্ষার্থী আইডি লিখুন")}
          hint={L(
            "Try class 8 with roll 3, or the ID IMSC-08A-03, to see a sample marksheet.",
            "নমুনা মার্কশিট দেখতে অষ্টম শ্রেণি ও রোল ৩, অথবা আইডি IMSC-08A-03 দিয়ে খুঁজুন।",
          )}
        />
      );
    } else {
      const sheet = await getMarksheet(exam, classNo, q);
      content = sheet ? (
        <>
          <div className="no-print mb-4 flex justify-end">
            <PrintButton />
          </div>
          <MarksheetView sheet={sheet} lang={lang} />
        </>
      ) : (
        <EmptyState
          title={L("No result found", "কোনো ফলাফল পাওয়া যায়নি")}
          hint={L(
            "Check the class, roll number or ID and try again.",
            "শ্রেণি, রোল নম্বর বা আইডি পরীক্ষা করে আবার চেষ্টা করুন।",
          )}
        />
      );
    }
  } else if (view === "merit") {
    const rows = await getMeritList(exam, classNo, 10);
    content = (
      <>
        <h2 className="mb-3 text-lg font-semibold">
          {L("Top 10 — ", "সেরা ১০ — ")}
          {classLabel(classNo, lang)}
        </h2>
        <ListTable rows={rows} lang={lang} showPosition />
      </>
    );
  } else {
    const rows = await getFailList(exam, classNo);
    content = (
      <>
        <h2 className="mb-3 text-lg font-semibold">
          {L("Not passed — ", "অনুত্তীর্ণ — ")}
          {classLabel(classNo, lang)}
        </h2>
        {rows.length === 0 ? (
          <EmptyState title={L("Everyone passed 🎉", "সবাই উত্তীর্ণ")} />
        ) : (
          <ListTable rows={rows} lang={lang} showPosition={false} />
        )}
      </>
    );
  }

  const tabs = [
    { label: L("Marksheet", "মার্কশিট"), href: href("/results", { ...base, view: undefined }), active: view === "marksheet" },
    { label: L("Merit list", "মেধাতালিকা"), href: href("/results", { exam, class: classNo, view: "merit" }), active: view === "merit" },
    { label: L("Fail list", "অনুত্তীর্ণ তালিকা"), href: href("/results", { exam, class: classNo, view: "fail" }), active: view === "fail" },
  ];

  return (
    <Container className="py-10">
      <PageHeader
        title={t.nav.results}
        description={L(
          "Pick the exam and class, then search by roll number or student ID.",
          "পরীক্ষা ও শ্রেণি নির্বাচন করে রোল নম্বর বা শিক্ষার্থী আইডি দিয়ে খুঁজুন।",
        )}
      />

      <Card className="no-print mb-6">
        <CardContent>
          <form action="/results" method="get" className="grid gap-3 md:grid-cols-[1.4fr_1fr_1.2fr_auto] md:items-end">
            {view !== "marksheet" ? <input type="hidden" name="view" value={view} /> : null}
            <label className="space-y-1.5 text-sm">
              <span className="text-muted-foreground">{L("Examination", "পরীক্ষা")}</span>
              <select
                name="exam"
                defaultValue={exam}
                className="h-11 w-full rounded-xl border border-border bg-card px-3 outline-none focus:border-primary"
              >
                {exams.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name[lang]}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1.5 text-sm">
              <span className="text-muted-foreground">{t.common.class}</span>
              <select
                name="class"
                defaultValue={String(classNo)}
                className="h-11 w-full rounded-xl border border-border bg-card px-3 outline-none focus:border-primary"
              >
                {classNumbers.map((c) => (
                  <option key={c} value={c}>
                    {classLabel(c, lang)}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1.5 text-sm">
              <span className="text-muted-foreground">{t.common.roll} / ID</span>
              <input
                name="q"
                defaultValue={q}
                placeholder={L("e.g. 3 or IMSC-08A-03", "যেমন ৩ বা IMSC-08A-03")}
                disabled={view !== "marksheet"}
                className="h-11 w-full rounded-xl border border-border bg-card px-3 outline-none placeholder:text-muted-foreground focus:border-primary disabled:opacity-50"
              />
            </label>
            <button type="submit" className={buttonStyles("primary", "md", "gap-2")}>
              <Search className="size-4" />
              {t.common.search}
            </button>
          </form>
        </CardContent>
      </Card>

      <div className="no-print mb-6">
        <FilterChips chips={tabs} />
      </div>

      {content}
    </Container>
  );
}
