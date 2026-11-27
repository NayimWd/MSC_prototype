import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Download, Paperclip } from "lucide-react";
import { getDict } from "@/lib/lang-server";
import { getNotice } from "@/lib/api";
import { categoryLabels } from "@/data/notices";
import { Container } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { PrintButton } from "@/components/shared/print-button";
import { formatDate } from "@/lib/utils";

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const notice = await getNotice(id);
  return { title: notice ? notice.title.en : "Notice" };
}

export default async function NoticeDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const { lang, t } = await getDict();
  const notice = await getNotice(id);
  if (!notice) notFound();

  return (
    <Container className="max-w-3xl py-10">
      <div className="no-print mb-6 flex items-center justify-between">
        <Link href="/notices" className={buttonStyles("ghost", "sm")}>
          <ArrowLeft className="size-4" />
          {t.common.back}
        </Link>
        <PrintButton />
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge tone="primary">{categoryLabels[notice.category][lang]}</Badge>
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <CalendarDays className="size-4" />
              {formatDate(notice.date, lang)}
            </span>
          </div>
          <h1 className="text-2xl font-bold leading-snug sm:text-3xl">{notice.title[lang]}</h1>
          <p className="mt-5 whitespace-pre-line leading-relaxed text-foreground/90">{notice.body[lang]}</p>

          {notice.attachment ? (
            <div className="mt-8 flex items-center gap-3 rounded-xl border border-border bg-muted p-4">
              <Paperclip className="size-5 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{notice.attachment.name}</p>
                <p className="text-xs text-muted-foreground">PDF · {notice.attachment.size}</p>
              </div>
              <span
                title="Demo only"
                className={buttonStyles("outline", "sm", "no-print cursor-not-allowed opacity-70")}
                aria-disabled
              >
                <Download className="size-4" />
                {lang === "bn" ? "ডাউনলোড (ডেমো)" : "Download (demo)"}
              </span>
            </div>
          ) : null}
        </CardContent>
      </Card>
    </Container>
  );
}
