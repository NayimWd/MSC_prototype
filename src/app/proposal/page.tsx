import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Check, GraduationCap, ShieldCheck, User, Users } from "lucide-react";
import { getDict } from "@/lib/lang-server";
import { cn, num } from "@/lib/utils";
import {
  additions,
  existingGroups,
  improvements,
  journeys,
  schoolProvides,
  type Feature,
  type Status,
} from "@/data/proposal";
import { Container, PageHeader, SectionTitle } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";

export const metadata: Metadata = { title: "Website proposal" };

// Number of sections found on the current website (from the audit in EXISTING_FEATURES.md).
const EXISTING_COUNT = 38;

const journeyIcons = { parent: Users, student: GraduationCap, teacher: User, admin: ShieldCheck };

function Section({
  id,
  tint,
  title,
  children,
}: {
  id: string;
  tint?: boolean;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-10", tint && "bg-muted/70")}>
      <Container>
        <SectionTitle>{title}</SectionTitle>
        <div className="mt-6">{children}</div>
      </Container>
    </section>
  );
}

export default async function ProposalPage() {
  const { lang } = await getDict();
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);

  const statusLabel: Record<Status, { text: string; tone: "success" | "warning" | "primary" }> = {
    built: { text: L("In prototype", "প্রোটোটাইপে আছে"), tone: "success" },
    partial: { text: L("Partly built", "আংশিক তৈরি"), tone: "warning" },
    planned: { text: L("Planned", "পরিকল্পিত"), tone: "primary" },
  };

  const featureGrid = (items: Feature[]) => (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f) => (
        <Card key={f.title.en} className="flex flex-col">
          <CardContent className="flex flex-1 flex-col gap-2">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold leading-snug">{f.title[lang]}</h3>
              <Badge tone={statusLabel[f.status].tone} className="shrink-0">
                {statusLabel[f.status].text}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{f.text[lang]}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const stats = [
    {
      value: EXISTING_COUNT,
      label: L("sections on the current website", "বর্তমান ওয়েবসাইটের অংশ"),
      className: "bg-primary text-primary-foreground",
    },
    {
      value: improvements.length,
      label: L("features we upgrade", "ফিচার আমরা উন্নত করছি"),
      className: "bg-secondary text-secondary-foreground",
    },
    {
      value: additions.length,
      label: L("new features added", "নতুন ফিচার যোগ হচ্ছে"),
      className: "border border-accent bg-accent/15 text-foreground",
    },
  ];

  return (
    <>
      <Container className="pt-10">
        <PageHeader
          title={L("Website proposal", "ওয়েবসাইট প্রস্তাবনা")}
          description={L(
            "What the school has today, what we improve, what is new, and how each person will use the site.",
            "স্কুলের বর্তমান সুবিধা, আমরা কী উন্নত করছি, নতুন কী যোগ হচ্ছে এবং প্রত্যেকে সাইটটি কীভাবে ব্যবহার করবেন।",
          )}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className={cn("rounded-2xl p-5", s.className)}>
              <p className="text-4xl font-bold">{num(s.value, lang)}</p>
              <p className="mt-1 text-sm">{s.label}</p>
            </div>
          ))}
        </div>

        <nav
          aria-label={L("On this page", "এই পেজে")}
          className="no-print mt-6 flex flex-wrap gap-2"
        >
          {[
            ["today", L("Today", "বর্তমান")],
            ["improve", L("Improved", "উন্নত")],
            ["new", L("New", "নতুন")],
            ["journeys", L("User journeys", "ব্যবহারকারীর যাত্রা")],
            ["needs", L("From the school", "স্কুল থেকে প্রয়োজন")],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className={buttonStyles("outline", "sm")}>
              {label}
            </a>
          ))}
        </nav>
      </Container>

      <div className="mt-6">
        <Section id="today" title={L("What the current website lists", "বর্তমান ওয়েবসাইটে যা আছে")}>
          <div className="grid gap-4 sm:grid-cols-2">
            {existingGroups.map((g) => (
              <Card key={g.title.en}>
                <CardContent>
                  <h3 className="font-semibold text-primary">{g.title[lang]}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{g.items[lang]}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="improve" tint title={L("What we improve", "যা আমরা উন্নত করছি")}>
          {featureGrid(improvements)}
        </Section>

        <Section id="new" title={L("What is new", "যা নতুন যোগ হচ্ছে")}>
          {featureGrid(additions)}
        </Section>

        <Section id="journeys" tint title={L("User journeys", "ব্যবহারকারীর যাত্রা")}>
          <div className="grid gap-5 md:grid-cols-2">
            {journeys.map((j) => {
              const Icon = journeyIcons[j.icon];
              return (
                <Card key={j.role.en} className="overflow-hidden">
                  <div className="flex items-center gap-3 bg-secondary px-5 py-3 text-secondary-foreground">
                    <Icon className="size-5" />
                    <h3 className="font-bold">{j.role[lang]}</h3>
                  </div>
                  <CardContent>
                    <ol className="space-y-3">
                      {j.steps.map((s, i) => (
                        <li key={s.en} className="flex items-start gap-3 text-sm">
                          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                            {num(i + 1, lang)}
                          </span>
                          <span className="pt-0.5">{s[lang]}</span>
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Section>

        <Section id="needs" title={L("What we need from the school", "স্কুল থেকে যা প্রয়োজন")}>
          <Card className="border-accent/60">
            <CardContent>
              <ul className="grid gap-3 sm:grid-cols-2">
                {schoolProvides.map((item) => (
                  <li key={item.en} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-success" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-muted-foreground">
                {L(
                  "Until then, every name, number and date in this prototype is sample data.",
                  "তার আগ পর্যন্ত এই প্রোটোটাইপের সব নাম, সংখ্যা ও তারিখ নমুনা তথ্য।",
                )}
              </p>
            </CardContent>
          </Card>
        </Section>
      </div>
    </>
  );
}
