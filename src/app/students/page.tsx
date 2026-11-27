import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { getDict } from "@/lib/lang-server";
import { getClassSummaries } from "@/lib/api";
import { classLabel } from "@/data/subjects";
import { privacy } from "@/data/school";
import { Container, PageHeader } from "@/components/ui/page-header";
import { num } from "@/lib/utils";

export const metadata: Metadata = { title: "Students" };

export default async function StudentsPage() {
  const { lang, t } = await getDict();
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const classes = await getClassSummaries();

  return (
    <Container className="py-10">
      <PageHeader
        title={t.nav.students}
        description={L(
          "Choose a class to see its sections and students.",
          "শ্রেণি নির্বাচন করে শাখা ও শিক্ষার্থীদের তালিকা দেখুন।",
        )}
      />

      {privacy.maskStudentContact ? (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-border bg-muted p-4 text-sm">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
          <p className="text-muted-foreground">
            {L(
              "Privacy protection is on: guardian phone numbers and addresses are hidden from public view.",
              "গোপনীয়তা সুরক্ষা চালু আছে: অভিভাবকের ফোন নম্বর ও ঠিকানা সর্বসাধারণের জন্য লুকানো থাকে।",
            )}
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {classes.map((c) => (
          <Link
            key={c.classNo}
            href={`/students/${c.classNo}`}
            className="group flex items-center justify-between rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <div>
              <p className="text-lg font-semibold group-hover:text-primary">{classLabel(c.classNo, lang)}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {num(c.sections, lang)} {L("sections", "শাখা")} · {num(c.total, lang)} {L("students", "শিক্ষার্থী")}
              </p>
            </div>
            <ChevronRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </Container>
  );
}
