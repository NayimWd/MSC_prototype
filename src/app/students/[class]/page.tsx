import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getDict } from "@/lib/lang-server";
import { getStudents } from "@/lib/api";
import { classLabel, classNumbers, sections, shifts, shiftLabels } from "@/data/subjects";
import { Container, PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { buttonStyles } from "@/components/ui/button";
import { FilterChips } from "@/components/shared/filter-chips";
import { SearchBox } from "@/components/shared/search-box";
import { href, num } from "@/lib/utils";

type Params = Promise<{ class: string }>;
type SP = Promise<{ section?: string; shift?: string; q?: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { class: c } = await params;
  return { title: `Class ${c} students` };
}

export default async function ClassStudentsPage({ params, searchParams }: { params: Params; searchParams: SP }) {
  const { class: classParam } = await params;
  const { section, shift, q } = await searchParams;
  const { lang, t } = await getDict();

  const classNo = classNumbers.find((c) => String(c) === classParam);
  if (!classNo) notFound();

  const sec = sections.find((s) => s === section);
  const sh = shifts.find((s) => s === shift);
  const items = await getStudents({ classNo, section: sec, shift: sh, q });

  const base = `/students/${classNo}`;
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);

  return (
    <Container className="py-10">
      <Link href="/students" className={buttonStyles("ghost", "sm", "mb-4")}>
        <ArrowLeft className="size-4" />
        {t.nav.students}
      </Link>
      <PageHeader
        title={`${classLabel(classNo, lang)} — ${t.nav.students}`}
        description={L(
          `${items.length} students shown. Filter by section or shift.`,
          `${num(items.length, lang)} জন শিক্ষার্থী দেখানো হচ্ছে। শাখা বা শিফট দিয়ে ফিল্টার করুন।`,
        )}
      />

      <div className="mb-6 space-y-4">
        <SearchBox
          action={base}
          defaultValue={q}
          placeholder={L("Search by name, roll or ID", "নাম, রোল বা আইডি দিয়ে খুঁজুন")}
          hidden={{ section: sec, shift: sh }}
          buttonLabel={t.common.search}
        />
        <FilterChips
          label={t.common.section}
          chips={[
            { label: t.common.all, href: href(base, { shift: sh, q }), active: !sec },
            ...sections.map((s) => ({ label: s, href: href(base, { section: s, shift: sh, q }), active: sec === s })),
          ]}
        />
        <FilterChips
          label={t.common.shift}
          chips={[
            { label: t.common.all, href: href(base, { section: sec, q }), active: !sh },
            ...shifts.map((s) => ({
              label: shiftLabels[s][lang],
              href: href(base, { section: sec, shift: s, q }),
              active: sh === s,
            })),
          ]}
        />
      </div>

      {items.length === 0 ? (
        <EmptyState
          title={t.common.noResults}
          hint={t.common.noResultsHint}
          action={
            <Link href={base} className={buttonStyles("outline", "sm")}>
              {t.common.clear}
            </Link>
          }
        />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-muted text-left text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">{t.common.roll}</th>
                <th className="px-4 py-3 font-medium">{L("Name", "নাম")}</th>
                <th className="px-4 py-3 font-medium">{t.common.section}</th>
                <th className="px-4 py-3 font-medium">{t.common.shift}</th>
              </tr>
            </thead>
            <tbody>
              {items.map((s) => (
                <tr key={s.id} className="border-t border-border transition-colors hover:bg-muted/60">
                  <td className="px-4 py-3 tabular-nums">{num(s.roll, lang)}</td>
                  <td className="px-4 py-3">
                    <Link href={`/students/${classNo}/${s.id}`} className="font-medium hover:text-primary hover:underline">
                      {s.name[lang]}
                    </Link>
                    <p className="text-xs text-muted-foreground">{s.id}</p>
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone="primary">{s.section}</Badge>
                  </td>
                  <td className="px-4 py-3">{shiftLabels[s.shift][lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Container>
  );
}
