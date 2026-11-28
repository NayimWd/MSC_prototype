import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Info } from "lucide-react";
import { getDict } from "@/lib/lang-server";
import { getCommittee, getDonors, getStaff } from "@/lib/people-api";
import {
  aboutTabLabels,
  aboutTabs,
  committeeGroups,
  donorCategories,
  positions,
  staffSections,
  type AboutTab,
  type CommitteeGroup,
  type DonorCategory,
  type StaffSection,
} from "@/data/people";
import { Container, PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { buttonStyles } from "@/components/ui/button";
import { FilterChips } from "@/components/shared/filter-chips";
import { SearchBox } from "@/components/shared/search-box";
import { Avatar, PersonCard } from "@/components/about/person-card";
import { href, num } from "@/lib/utils";

export const metadata: Metadata = { title: "About us" };

type SP = Promise<{ tab?: string; q?: string; filter?: string }>;

export default async function AboutPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { lang, t } = await getDict();
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);

  const tab: AboutTab = (aboutTabs as readonly string[]).includes(sp.tab ?? "") ? (sp.tab as AboutTab) : "committee";
  const q = sp.q;
  const has = (obj: object) => (sp.filter && sp.filter in obj ? sp.filter : undefined);

  let options: { key: string; label: string }[] = [];
  let active: string | undefined;
  let cards: ReactNode[] = [];

  if (tab === "committee") {
    active = has(committeeGroups);
    options = Object.entries(committeeGroups).map(([key, label]) => ({ key, label: label[lang] }));
    const items = await getCommittee({ q, group: active as CommitteeGroup | undefined });
    cards = items.map((m) => (
      <PersonCard
        key={m.id}
        avatar={<Avatar name={m.name.en} photo={m.photo} />}
        title={m.name[lang]}
        subtitle={m.profession[lang]}
        badges={<Badge tone="primary">{positions[m.position].label[lang]}</Badge>}
        meta={
          m.since ? L(`Member since ${num(m.since, lang)}`, `${num(m.since, lang)} সাল থেকে সদস্য`) : undefined
        }
      />
    ));
  } else if (tab === "donors") {
    active = has(donorCategories);
    options = Object.entries(donorCategories).map(([key, label]) => ({ key, label: label[lang] }));
    const items = await getDonors({ q, category: active as DonorCategory | undefined });
    cards = items.map((d) => (
      <PersonCard
        key={d.id}
        avatar={<Avatar name={d.name.en} kind={d.kind} />}
        title={d.name[lang]}
        subtitle={d.what[lang]}
        badges={
          <>
            <Badge tone="primary">{donorCategories[d.category][lang]}</Badge>
            <Badge>{num(d.year, lang)}</Badge>
          </>
        }
      />
    ));
  } else {
    active = has(staffSections);
    options = Object.entries(staffSections).map(([key, label]) => ({ key, label: label[lang] }));
    const items = await getStaff({ q, section: active as StaffSection | undefined });
    cards = items.map((s) => (
      <PersonCard
        key={s.id}
        avatar={<Avatar name={s.name.en} />}
        title={s.name[lang]}
        subtitle={s.designation[lang]}
        badges={<Badge tone="primary">{staffSections[s.section][lang]}</Badge>}
        meta={L(`Joined ${num(s.joined, lang)}`, `${num(s.joined, lang)} সালে যোগদান`)}
      />
    ));
  }

  const tabChips = aboutTabs.map((key) => ({
    label: aboutTabLabels[key][lang],
    href: href("/about", { tab: key }),
    active: tab === key,
  }));

  const filterChips = [
    { label: t.common.all, href: href("/about", { tab, q }), active: !active },
    ...options.map((o) => ({
      label: o.label,
      href: href("/about", { tab, q, filter: o.key }),
      active: active === o.key,
    })),
  ];

  return (
    <Container className="py-10">
      <PageHeader
        title={L("About us", "আমাদের সম্পর্কে")}
        description={L(
          "The people behind the school: the governing committee, donors and staff.",
          "স্কুলের পেছনের মানুষ: পরিচালনা কমিটি, দাতা সদস্য ও কর্মচারী।",
        )}
      />

      <Link
        href="/leadership"
        className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-border border-l-4 border-l-accent bg-card p-4 text-sm shadow-sm transition-colors hover:border-primary/40"
      >
        <span className="font-medium">
          {L("Read the messages of the Chairman and the Principal", "চেয়ারম্যান ও অধ্যক্ষের বাণী পড়ুন")}
        </span>
        <span className="font-medium text-primary">{L("Read", "পড়ুন")} →</span>
      </Link>

      <div className="mb-6 space-y-4">
        <FilterChips chips={tabChips} />
        <SearchBox
          action="/about"
          defaultValue={q}
          placeholder={t.common.searchPlaceholder}
          hidden={{ tab, filter: active }}
          buttonLabel={t.common.search}
        />
        <FilterChips chips={filterChips} />
      </div>

      <div className="mb-6 flex items-start gap-3 rounded-xl border border-border bg-muted p-4 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-5 shrink-0 text-primary" />
        <p>
          {L(
            "Sample data. The school will provide the real names and details.",
            "নমুনা তথ্য। স্কুল প্রকৃত নাম ও তথ্য সরবরাহ করবে।",
          )}
        </p>
      </div>

      {cards.length === 0 ? (
        <EmptyState
          title={t.common.noResults}
          hint={t.common.noResultsHint}
          action={
            <Link href={href("/about", { tab })} className={buttonStyles("outline", "sm")}>
              {t.common.clear}
            </Link>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{cards}</div>
      )}
    </Container>
  );
}
