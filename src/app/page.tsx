import Link from "next/link";
import { Suspense } from "react";
import { BookOpenCheck, CalendarClock, GraduationCap, Library, Megaphone, Users, UserSquare2 } from "lucide-react";
import { getDict } from "@/lib/lang-server";
import { getPinnedNotices } from "@/lib/api";
import { Container, SectionTitle } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { buttonStyles } from "@/components/ui/button";
import { CardSkeleton } from "@/components/ui/skeleton";
import { NoticeCard } from "@/components/shared/notice-card";
import { HeroBanner, type HeroSlide } from "@/components/home/hero-banner";
import { classNumbers, classLabel, sections } from "@/data/subjects";
import { exams } from "@/data/results";
import { leaders } from "@/data/leadership";
import { school } from "@/data/school";
import { LeaderPhoto } from "@/components/shared/leader-photo";
import { students } from "@/data/students";
import { teachers } from "@/data/teachers";
import { cn, num } from "@/lib/utils";
import type { Lang } from "@/lib/i18n";

const copy = {
  eyebrow: { en: "Welcome to", bn: "স্বাগতম" },
  slideDots: { en: "Go to slide", bn: "স্লাইড" },
  est: { en: "Est.", bn: "স্থাপিত" },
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

// Sample marketing text for the pitch. The school should approve the final wording.
const slideCopy = [
  {
    icon: "admission",
    tag: { en: "Admission open", bn: "ভর্তি চলছে" },
    title: { en: "Give your child a bright start.", bn: "আপনার সন্তানের উজ্জ্বল ভবিষ্যতের সূচনা করুন।" },
    text: {
      en: "Read the admission notice and get ready for the new session.",
      bn: "ভর্তির নোটিশ পড়ুন এবং নতুন সেশনের জন্য প্রস্তুতি নিন।",
    },
    cta: { en: "Admission notice", bn: "ভর্তির নোটিশ" },
    href: "/notices?category=admission",
  },
  {
    icon: "results",
    tag: { en: "Results", bn: "ফলাফল" },
    title: { en: "Your result, in a few seconds.", bn: "মাত্র কয়েক সেকেন্ডে আপনার ফলাফল।" },
    text: {
      en: "Enter your class and roll number to see your marksheet and print it.",
      bn: "শ্রেণি ও রোল নম্বর দিয়ে মার্কশিট দেখুন এবং প্রিন্ট করুন।",
    },
    cta: { en: "Find your result", bn: "ফলাফল খুঁজুন" },
    href: "/results",
  },
  {
    icon: "quality",
    tag: { en: "Since 2016", bn: "২০১৬ সাল থেকে" },
    title: { en: "Learning with care, right here in Bogura.", bn: "বগুড়ায়, যত্ন ও নিষ্ঠার সঙ্গে শিক্ষা।" },
    text: {
      en: "Read the messages of our Chairman and Principal.",
      bn: "আমাদের চেয়ারম্যান ও অধ্যক্ষের বাণী পড়ুন।",
    },
    cta: { en: "Read the messages", bn: "বাণী পড়ুন" },
    href: "/leadership",
  },
  {
    icon: "routine",
    tag: { en: "Class routine", bn: "ক্লাস রুটিন" },
    title: { en: "Never miss a class.", bn: "কোনো ক্লাস যেন বাদ না পড়ে।" },
    text: {
      en: "See today's classes by class and section, and print the whole week.",
      bn: "শ্রেণি ও শাখা অনুযায়ী আজকের ক্লাস দেখুন এবং পুরো সপ্তাহের রুটিন প্রিন্ট করুন।",
    },
    cta: { en: "View routine", bn: "রুটিন দেখুন" },
    href: "/routines",
  },
] as const;

// Each tone is written out in full so Tailwind can see the class names.
const statTones = [
  { card: "bg-hero-from text-white", icon: "bg-white/15 text-white", label: "text-white/85" },
  { card: "bg-hero-from text-white", icon: "bg-white/15 text-white", label: "text-white/85" },
  { card: "bg-hero-from text-white", icon: "bg-white/15 text-white", label: "text-white/85" },
  { card: "bg-hero-from text-white", icon: "bg-white/15 text-white", label: "text-white/85" },
];

const linkTones = {
  accent: {
    top: "border-t-accent",
    icon: "bg-accent/15 text-accent group-hover:bg-accent group-hover:text-accent-foreground",
  },
  primary: {
    top: "border-t-primary",
    icon: "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground",
  },
  success: {
    top: "border-t-success",
    icon: "bg-success/15 text-success group-hover:bg-success group-hover:text-white",
  },
  secondary: {
    top: "border-t-secondary",
    icon: "bg-secondary text-secondary-foreground group-hover:bg-primary group-hover:text-primary-foreground",
  },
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

  const slides: HeroSlide[] = slideCopy.map((s) => ({
    icon: s.icon,
    tag: s.tag[lang],
    title: s.title[lang],
    text: s.text[lang],
    cta: s.cta[lang],
    href: s.href,
  }));

  const facts = [
    `${copy.est[lang]} ${num(school.established, lang)}`,
    `EIIN ${num(school.eiin, lang)}`,
    t.city,
  ];

  const stats = [
    { label: copy.students[lang], value: students.length, icon: Users },
    { label: copy.teachers[lang], value: teachers.length, icon: UserSquare2 },
    { label: copy.classes[lang], value: classNumbers.length, icon: GraduationCap },
    { label: copy.sectionsLabel[lang], value: sections.length * classNumbers.length, icon: BookOpenCheck },
  ];

  const links = [
    { href: "/notices", label: t.nav.notices, icon: Megaphone, tone: linkTones.accent },
    { href: "/results", label: t.nav.results, icon: BookOpenCheck, tone: linkTones.primary },
    { href: "/routines", label: t.nav.routines, icon: CalendarClock, tone: linkTones.secondary },
    { href: "/academics", label: t.nav.academics, icon: Library, tone: linkTones.success },
    { href: "/teachers", label: t.nav.teachers, icon: UserSquare2, tone: linkTones.primary },
    { href: "/students", label: t.nav.students, icon: Users, tone: linkTones.secondary },
  ];

  return (
    <>
      {/* Hero: gradient from the brand palette, with an orange glow and soft shapes. */}
      <section className="relative isolate overflow-hidden bg-linear-to-br from-hero-from to-hero-to text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-24 -top-28 size-96 rounded-full bg-accent/30 blur-3xl" />
          <div className="absolute -bottom-32 -left-24 size-96 rounded-full bg-white/10 blur-3xl" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(rgb(255 255 255 / 0.14) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <GraduationCap className="absolute -bottom-12 right-[36%] hidden size-72 -rotate-12 text-white/5 lg:block" />
        </div>

        <Container className="grid gap-10 pb-24 pt-14 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:pb-28 lg:pt-20">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/80">{copy.eyebrow[lang]}</p>
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{t.schoolName}</h1>
            <span className="mt-4 block h-1 w-14 rounded-full bg-accent" />
            <ul className="mt-4 flex flex-wrap gap-2">
              {facts.map((f) => (
                <li key={f} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <HeroBanner slides={slides} dotsLabel={copy.slideDots[lang]} />
            </div>
          </div>

          <Card className="border-t-4 border-t-accent shadow-xl">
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

      {/* Stats overlap the bottom of the hero. */}
      <Container className="relative z-10 -mt-12">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => {
            const tone = statTones[i % statTones.length];
            return (
              <div key={s.label} className={cn("flex items-center gap-4 rounded-2xl p-5 shadow-lg", tone.card)}>
                <div className={cn("grid size-11 shrink-0 place-items-center rounded-xl", tone.icon)}>
                  <s.icon className="size-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{num(s.value, lang)}</p>
                  <p className={cn("text-sm", tone.label)}>{s.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>

      <Container className="mt-14">
        <div className="mb-4">
          <SectionTitle>{copy.explore[lang]}</SectionTitle>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "group flex flex-col items-center gap-3 rounded-2xl border border-border border-t-4 bg-card p-5 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md",
                l.tone.top,
              )}
            >
              <span className={cn("grid size-12 place-items-center rounded-xl transition-colors", l.tone.icon)}>
                <l.icon className="size-6" />
              </span>
              <span className="text-sm font-semibold">{l.label}</span>
            </Link>
          ))}
        </div>
      </Container>

      {/* Notice board on a light brand tint. */}
      <section className="mt-14 border-y border-primary/15 bg-primary/5 py-12">
        <Container>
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
      </section>

      {/* Leadership on a dark band. */}
      <section className="bg-secondary py-12 text-secondary-foreground">
        <Container>
          <div className="mb-6">
            <SectionTitle>{copy.leaders[lang]}</SectionTitle>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {(["chairman", "principal"] as const).map((key) => {
              const p = leaders[key];
              return (
                <Card key={key} className="flex flex-col overflow-hidden">
                  <div className="bg-hero-from px-6 py-3.5 text-white">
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
      </section>
    </>
  );
}
