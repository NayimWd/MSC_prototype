import type { Metadata } from "next";
import { Info } from "lucide-react";
import { getDict } from "@/lib/lang-server";
import { tabLabels, tabs, type Tab } from "@/data/academics";
import { classLabel, classNumbers } from "@/data/subjects";
import { Container, PageHeader } from "@/components/ui/page-header";
import { FilterChips } from "@/components/shared/filter-chips";
import { PrintButton } from "@/components/shared/print-button";
import { BooksView } from "@/components/academics/books-view";
import { SyllabusView } from "@/components/academics/syllabus-view";
import { SeatsView } from "@/components/academics/seats-view";
import { FeesView } from "@/components/academics/fees-view";
import { DressView } from "@/components/academics/dress-view";
import { href } from "@/lib/utils";

export const metadata: Metadata = { title: "Academics" };

type SP = Promise<{ tab?: string; class?: string }>;

const classTabs: Tab[] = ["books", "syllabus", "fees"];

export default async function AcademicsPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { lang, t } = await getDict();
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);

  const tab: Tab = (tabs as readonly string[]).includes(sp.tab ?? "") ? (sp.tab as Tab) : "books";
  const parsed = Number(sp.class);
  const classNo = (classNumbers as readonly number[]).includes(parsed) ? parsed : classNumbers[0];
  const usesClass = classTabs.includes(tab);

  const tabChips = tabs.map((key) => ({
    label: tabLabels[key][lang],
    href: href("/academics", { tab: key, class: classTabs.includes(key) ? classNo : undefined }),
    active: tab === key,
  }));

  const classChips = classNumbers.map((c) => ({
    label: classLabel(c, lang),
    href: href("/academics", { tab, class: c }),
    active: classNo === c,
  }));

  return (
    <Container className="py-10">
      <PageHeader
        title={L("Academics", "একাডেমিক")}
        description={L(
          "Books, syllabus, seats, fees and dress code, class by class.",
          "বই, সিলেবাস, আসন, ফি ও ড্রেস কোড—শ্রেণি অনুযায়ী।",
        )}
        actions={<PrintButton />}
      />

      <div className="no-print mb-6 space-y-4">
        <FilterChips chips={tabChips} />
        {usesClass ? <FilterChips label={t.common.class} chips={classChips} /> : null}
      </div>

      <div className="mb-6 flex items-start gap-3 rounded-xl border border-border bg-muted p-4 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-5 shrink-0 text-primary" />
        <p>
          {L(
            "Sample data. The school will provide the real numbers and lists.",
            "নমুনা তথ্য। স্কুল প্রকৃত সংখ্যা ও তালিকা সরবরাহ করবে।",
          )}
        </p>
      </div>

      {tab === "books" ? <BooksView classNo={classNo} lang={lang} /> : null}
      {tab === "syllabus" ? <SyllabusView classNo={classNo} lang={lang} /> : null}
      {tab === "seats" ? <SeatsView lang={lang} /> : null}
      {tab === "fees" ? <FeesView classNo={classNo} lang={lang} /> : null}
      {tab === "dress" ? <DressView lang={lang} /> : null}
    </Container>
  );
}
