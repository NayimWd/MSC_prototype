import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpenCheck, Lock } from "lucide-react";
import { getDict } from "@/lib/lang-server";
import { getStudent } from "@/lib/api";
import { maskPhone } from "@/data/students";
import { privacy } from "@/data/school";
import { classLabel, shiftLabels } from "@/data/subjects";
import { exams } from "@/data/results";
import { Container } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { href, num } from "@/lib/utils";

type Params = Promise<{ class: string; id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const s = await getStudent(id);
  return { title: s ? s.name.en : "Student" };
}

export default async function StudentDetailPage({ params }: { params: Params }) {
  const { class: classParam, id } = await params;
  const { lang, t } = await getDict();
  const student = await getStudent(id);
  if (!student || String(student.classNo) !== classParam) notFound();

  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const masked = privacy.maskStudentContact;

  const info = [
    [L("Student ID", "শিক্ষার্থী আইডি"), student.id],
    [L("Class", "শ্রেণি"), classLabel(student.classNo, lang)],
    [t.common.section, student.section],
    [t.common.roll, num(student.roll, lang)],
    [t.common.shift, shiftLabels[student.shift][lang]],
    [L("Gender", "লিঙ্গ"), student.gender === "male" ? L("Male", "ছেলে") : L("Female", "মেয়ে")],
  ];

  return (
    <Container className="max-w-3xl py-10">
      <Link href={`/students/${student.classNo}`} className={buttonStyles("ghost", "sm", "mb-6")}>
        <ArrowLeft className="size-4" />
        {t.common.back}
      </Link>

      <Card>
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <span className="grid size-20 shrink-0 place-items-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
              {student.name.en[0]}
            </span>
            <div>
              <h1 className="text-2xl font-bold">{student.name[lang]}</h1>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge tone="primary">{classLabel(student.classNo, lang)}</Badge>
                <Badge>
                  {t.common.section} {student.section}
                </Badge>
              </div>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {info.map(([k, v]) => (
              <div key={k} className="rounded-xl bg-muted p-4">
                <dt className="text-xs text-muted-foreground">{k}</dt>
                <dd className="mt-0.5 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mb-3 mt-8 flex items-center gap-2 font-semibold">
            {L("Guardian contact", "অভিভাবকের তথ্য")}
            {masked ? (
              <Badge tone="warning">
                <Lock className="size-3" />
                {L("Hidden for privacy", "গোপনীয়তার জন্য লুকানো")}
              </Badge>
            ) : null}
          </h2>
          <dl className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border p-4">
              <dt className="text-xs text-muted-foreground">{L("Guardian", "অভিভাবক")}</dt>
              <dd className="mt-0.5 font-medium">{student.guardian[lang]}</dd>
            </div>
            <div className="rounded-xl border border-border p-4">
              <dt className="text-xs text-muted-foreground">{L("Phone", "ফোন")}</dt>
              <dd className="mt-0.5 font-medium tabular-nums">{masked ? maskPhone(student.phone) : student.phone}</dd>
            </div>
            <div className="rounded-xl border border-border p-4 sm:col-span-2">
              <dt className="text-xs text-muted-foreground">{L("Address", "ঠিকানা")}</dt>
              <dd className="mt-0.5 font-medium">{masked ? "••••••••••" : student.address[lang]}</dd>
            </div>
          </dl>

          <Link
            href={href("/results", { exam: exams[0].id, class: student.classNo, q: student.id })}
            className={buttonStyles("outline", "md", "mt-8 w-full sm:w-auto")}
          >
            <BookOpenCheck className="size-4" />
            {L("View result", "ফলাফল দেখুন")}
          </Link>
        </CardContent>
      </Card>
    </Container>
  );
}
