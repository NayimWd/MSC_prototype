import type { Metadata } from "next";
import { getDict } from "@/lib/lang-server";
import { getNotices } from "@/lib/api";
import { categoryLabels, type NoticeCategory } from "@/data/notices";
import { Container, PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { buttonStyles } from "@/components/ui/button";
import { NoticeCard } from "@/components/shared/notice-card";
import { FilterChips } from "@/components/shared/filter-chips";
import { SearchBox } from "@/components/shared/search-box";
import { href } from "@/lib/utils";
import Link from "next/link";

export const metadata: Metadata = { title: "Notices" };

type SP = Promise<{ q?: string; category?: string }>;

export default async function NoticesPage({ searchParams }: { searchParams: SP }) {
  const { q, category } = await searchParams;
  const { lang, t } = await getDict();

  const activeCategory = category && category in categoryLabels ? (category as NoticeCategory) : undefined;
  const items = await getNotices({ q, category: activeCategory });

  const chips = [
    { label: t.common.all, href: href("/notices", { q }), active: !activeCategory },
    ...(Object.keys(categoryLabels) as NoticeCategory[]).map((c) => ({
      label: categoryLabels[c][lang],
      href: href("/notices", { q, category: c }),
      active: activeCategory === c,
    })),
  ];

  return (
    <Container className="py-10">
      <PageHeader
        title={t.nav.notices}
        description={lang === "bn" ? "প্রতিষ্ঠানের সকল নোটিশ ও বিজ্ঞপ্তি এক জায়গায়।" : "All school notices and circulars in one place."}
      />

      <div className="mb-6 space-y-4">
        <SearchBox
          action="/notices"
          defaultValue={q}
          placeholder={t.common.searchPlaceholder}
          hidden={{ category: activeCategory }}
          buttonLabel={t.common.search}
        />
        <FilterChips chips={chips} />
      </div>

      {items.length === 0 ? (
        <EmptyState
          title={t.common.noResults}
          hint={t.common.noResultsHint}
          action={
            <Link href="/notices" className={buttonStyles("outline", "sm")}>
              {t.common.clear}
            </Link>
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((n) => (
            <NoticeCard key={n.id} notice={n} lang={lang} pinnedLabel={t.common.pinned} />
          ))}
        </div>
      )}
    </Container>
  );
}
