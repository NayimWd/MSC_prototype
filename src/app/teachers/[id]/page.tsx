import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, CalendarDays, Mail, Phone } from "lucide-react";
import { getDict } from "@/lib/lang-server";
import { getTeacher } from "@/lib/api";
import { departments } from "@/data/subjects";
import { Container } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { num } from "@/lib/utils";

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const teacher = await getTeacher(id);
  return { title: teacher ? teacher.name.en : "Teacher" };
}

export default async function TeacherDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const { lang, t } = await getDict();
  const teacher = await getTeacher(id);
  if (!teacher) notFound();

  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const rows = [
    { icon: Award, label: L("Qualification", "শিক্ষাগত যোগ্যতা"), value: teacher.qualification },
    { icon: CalendarDays, label: L("Joined", "যোগদান"), value: num(teacher.joined, lang) },
    { icon: Phone, label: L("Phone", "ফোন"), value: teacher.phone },
    { icon: Mail, label: L("Email", "ইমেইল"), value: teacher.email },
  ];

  return (
    <Container className="max-w-3xl py-10">
      <Link href="/teachers" className={buttonStyles("ghost", "sm", "mb-6")}>
        <ArrowLeft className="size-4" />
        {t.common.back}
      </Link>

      <Card>
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <span className="grid size-24 shrink-0 place-items-center rounded-full bg-primary/10 text-3xl font-bold text-primary">
              {teacher.name.en
                .replace(/^(Md\.|Mst\.|Dr\.)\s*/i, "")
                .split(" ")
                .slice(0, 2)
                .map((w) => w[0])
                .join("")}
            </span>
            <div>
              <h1 className="text-2xl font-bold">{teacher.name[lang]}</h1>
              <p className="text-muted-foreground">{teacher.designation[lang]}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge tone="primary">{teacher.subject[lang]}</Badge>
                <Badge>{departments[teacher.department][lang]}</Badge>
              </div>
            </div>
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {rows.map((r) => (
              <div key={r.label} className="flex items-start gap-3 rounded-xl bg-muted p-4">
                <r.icon className="mt-0.5 size-5 text-primary" />
                <div className="min-w-0">
                  <dt className="text-xs text-muted-foreground">{r.label}</dt>
                  <dd className="truncate font-medium">{r.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
    </Container>
  );
}
