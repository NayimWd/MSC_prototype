import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, BookOpenCheck, CalendarClock, GraduationCap, Megaphone, Users, UserSquare2 } from "lucide-react";
import { getDict } from "@/lib/lang-server";
import { getPinnedNotices } from "@/lib/api";
import { Container, SectionTitle } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { buttonStyles } from "@/components/ui/button";
import { CardSkeleton } from "@/components/ui/skeleton";
import { NoticeCard } from "@/components/shared/notice-card";
import { classNumbers, classLabel, sections } from "@/data/subjects";
import { exams } from "@/data/results";
import { leaders } from "@/data/leadership";
import { LeaderPhoto } from "@/components/shared/leader-photo";
import { students } from "@/data/students";
import { teachers } from "@/data/teachers";
import { num } from "@/lib/utils";
import type { Lang } from "@/lib/i18n";

const copy = {
  eyebrow: { en: "Welcome to", bn: "স্বাগতম" },
  headline: {
    en: "Everything parents and students need, in one place.",
    bn: "অভিভাবক ও শিক্ষার্থীদের সব প্রয়োজনীয় তথ্য এক জায়গায়।",
  },
  sub: {
    en: "Check notices, find results, view class routines and meet our teachers — fast on any phone.",
    bn: "নোটিশ দেখুন, ফলাফল খুঁজুন, ক্লাস রুটিন দেখুন এবং শিক্ষকদের সঙ্গে পরিচিত হোন — যেকোনো ফোনে দ্রুত।",
  },
  resultCta: { en: "Find your result", bn: "ফলাফল খুঁজুন" },
  noticeCta: { en: "Latest notices", bn: "সর্বশেষ নোটিশ" },
  quickResult: { en: "Quick result lookup", bn: "দ্রুত ফলাফল অনুসন্ধান" },
  rollPlaceholder: { en: "Roll number or student ID", bn: "রোল নম্বর বা শিক্ষার্থী আইডি" },
  go: { en: "Search", bn: "খুঁজুন" },
  students: { en: "Students", bn: "শিক্ষার্থী" },
  teachers: { en: "Teachers", bn: "শিক্ষক" },
  classes: { en: "Classes", bn: "শ্রেণি" },
  sectionsLabel: { en: "Sections", bn: "শাখা" },
  explore: { en: "Explore", bn: "দেখুন" },
  latest: { en: "Notice board", bn: "নোটিশ বোর্ড" },
  readFull: { en: "Read full message", bn: "পূর্ণ বাণী পড়ুন" },
  leaders: { en: "Words from our leaders", bn: "আমাদের নেতৃত্বের বাণী" },
};

async function PinnedNotices({ lang, pinnedLabel }: { lang: Lang; pinnedLabel: string }) {
  const items = await getPinnedNotices(4);
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((n) => (
        <NoticeCard key={n.id} notice={n} lang={lang} pinnedLabel={pinnedLabel} />
      ))}
    </div>
  );
}

export default async function HomePage() {
  const { lang, t } = await getDict();

  const stats = [
    { label: copy.students[lang], value: students.length, icon: Users },
    { label: copy.teachers[lang], value: teachers.length, icon: UserSquare2 },
    { label: copy.classes[lang], value: classNumbers.length, icon: GraduationCap },
    { label: copy.sectionsLabel[lang], value: sections.length * classNumbers.length, icon: BookOpenCheck },
  ];

  const links = [
    { href: "/notices", label: t.nav.notices, icon: Megaphone },
    { href: "/results", label: t.nav.results, icon: BookOpenCheck },
    { href: "/routines", label: t.nav.routines, icon: CalendarClock },
    { href: "/teachers", label: t.nav.teachers, icon: UserSquare2 },
    { href: "/students", label: t.nav.students, icon: Users },
  ];

  return (
    <>
      <section className="border-b border-border bg-gradient-to-b from-primary/10 to-transparent">
        <Container className="grid gap-10 py-14 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:py-20">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">{copy.eyebrow[lang]}</p>
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{t.schoolName}</h1>
            <p className="mt-4 text-xl font-medium text-foreground/90">{copy.headline[lang]}</p>
            <p className="mt-3 max-w-xl text-muted-foreground">{copy.sub[lang]}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/results" className={buttonStyles("primary")}>
                {copy.resultCta[lang]}
                <ArrowRight className="size-4" />
              </Link>
              <Link href="/notices" className={buttonStyles("outline")}>
                {copy.noticeCta[lang]}
              </Link>
            </div>
          </div>

          <Card className="shadow-md">
            <CardContent>
              <h2 className="mb-4 font-semibold">{copy.quickResult[lang]}</h2>
              <form action="/results" method="get" className="space-y-3">
                <input type="hidden" name="exam" value={exams[0].id} />
                <div className="grid grid-cols-2 gap-3">
                  <label className="space-y-1.5 text-sm">
                    <span className="text-muted-foreground">{t.common.class}</span>
                    <select
                      name="class"
                      defaultValue="8"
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
                      placeholder={copy.rollPlaceholder[lang]}
                      className="h-11 w-full rounded-xl border border-border bg-card px-3 outline-none placeholder:text-muted-foreground focus:border-primary"
                    />
                  </label>
                </div>
                <button type="submit" className={buttonStyles("primary", "md", "w-full")}>
                  {copy.go[lang]}
                </button>
              </form>
            </CardContent>
          </Card>
        </Container>
      </section>

      <Container className="py-12">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <Card key={s.label}>
              <CardContent className="flex items-center gap-4">
                <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <s.icon className="size-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{num(s.value, lang)}</p>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>

      <Container>
        <div className="mb-4">
          <SectionTitle>{copy.explore[lang]}</SectionTitle>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-5 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <l.icon className="size-6" />
              </span>
              <span className="text-sm font-semibold">{l.label}</span>
            </Link>
          ))}
        </div>
      </Container>

      <Container className="mt-14">
        <div className="mb-4 flex items-end justify-between">
          <SectionTitle>{copy.latest[lang]}</SectionTitle>
          <Link href="/notices" className="text-sm font-medium text-primary hover:underline">
            {t.common.viewAll} →
          </Link>
        </div>
        <Suspense
          fallback={
            <div className="grid gap-4 md:grid-cols-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          }
        >
          <PinnedNotices lang={lang} pinnedLabel={t.common.pinned} />
        </Suspense>
      </Container>

      <Container className="mt-14">
        <div className="mb-4">
          <SectionTitle>{copy.leaders[lang]}</SectionTitle>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {(["chairman", "principal"] as const).map((key) => {
            const p = leaders[key];
            return (
              <Card key={key} className="flex flex-col overflow-hidden">
                <div className="bg-secondary px-6 py-3.5 text-secondary-foreground">
                  <h3 className="font-semibold">{p.title[lang]}</h3>
                  <span className="mt-2 block h-0.5 w-10 rounded-full bg-accent" />
                </div>
                <CardContent className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-center gap-4">
                    <LeaderPhoto
                      src={p.photo}
                      name={p.name}
                      className="size-16 rounded-full ring-2 ring-accent ring-offset-2 ring-offset-card"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-primary">{p.role[lang]}</p>
                      <p className="font-bold leading-snug">{p.name}</p>
                    </div>
                  </div>
                  <p lang="bn" className="line-clamp-5 leading-7 text-muted-foreground">
                    {p.message[0]}
                  </p>
                  <Link href={`/leadership#${key}`} className="mt-auto text-sm font-medium text-primary hover:underline">
                    {copy.readFull[lang]} →
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Container>
    </>
  );
}
