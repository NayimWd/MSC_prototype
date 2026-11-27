import type { Metadata } from "next";
import Link from "next/link";
import { getDict } from "@/lib/lang-server";
import { getTeachers } from "@/lib/api";
import { departments } from "@/data/subjects";
import { Container, PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { buttonStyles } from "@/components/ui/button";
import { FilterChips } from "@/components/shared/filter-chips";
import { SearchBox } from "@/components/shared/search-box";
import { href } from "@/lib/utils";

export const metadata: Metadata = { title: "Teachers" };

type SP = Promise<{ q?: string; department?: string }>;

function initials(name: string) {
  return name
    .replace(/^(Md\.|Mst\.|Dr\.)\s*/i, "")
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

export default async function TeachersPage({ searchParams }: { searchParams: SP }) {
  const { q, department } = await searchParams;
  const { lang, t } = await getDict();
  const dept = department && department in departments ? department : undefined;
  const items = await getTeachers({ q, department: dept });

  const chips = [
    { label: t.common.all, href: href("/teachers", { q }), active: !dept },
    ...Object.entries(departments).map(([key, label]) => ({
      label: label[lang],
      href: href("/teachers", { q, department: key }),
      active: dept === key,
    })),
  ];

  return (
    <Container className="py-10">
      <PageHeader
        title={t.nav.teachers}
        description={lang === "bn" ? "আমাদের শিক্ষকমণ্ডলী — বিভাগ অনুযায়ী খুঁজুন।" : "Meet our faculty — filter by department."}
      />

      <div className="mb-6 space-y-4">
        <SearchBox
          action="/teachers"
          defaultValue={q}
          placeholder={t.common.searchPlaceholder}
          hidden={{ department: dept }}
          buttonLabel={t.common.search}
        />
        <FilterChips chips={chips} />
      </div>

      {items.length === 0 ? (
        <EmptyState
          title={t.common.noResults}
          hint={t.common.noResultsHint}
          action={
            <Link href="/teachers" className={buttonStyles("outline", "sm")}>
              {t.common.clear}
            </Link>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((teacher) => (
            <Link
              key={teacher.id}
              href={`/teachers/${teacher.id}`}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                {initials(teacher.name.en)}
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold group-hover:text-primary">{teacher.name[lang]}</p>
                <p className="truncate text-sm text-muted-foreground">{teacher.designation[lang]}</p>
                <Badge tone="primary" className="mt-2">
                  {teacher.subject[lang]}
                </Badge>
              </div>
            </Link>
          ))}
        </div>
      )}
    </Container>
  );
}
