import type { Metadata } from "next";
import { Info } from "lucide-react";
import { getDict } from "@/lib/lang-server";
import { leaders } from "@/data/leadership";
import { Container, PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { LeaderPhoto } from "@/components/shared/leader-photo";

export const metadata: Metadata = { title: "Leadership messages" };

export default async function LeadershipPage() {
  const { lang, t } = await getDict();
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);

  return (
    <Container className="max-w-4xl py-10">
      <PageHeader
        title={L("Messages from our leadership", "আমাদের নেতৃত্বের বাণী")}
        description={t.schoolName}
      />

      {lang === "en" ? (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-border bg-muted p-4 text-sm text-muted-foreground">
          <Info className="mt-0.5 size-5 shrink-0 text-primary" />
          <p>These messages are shown in Bangla, as written by the school.</p>
        </div>
      ) : null}

      <div className="space-y-8">
        {(["chairman", "principal"] as const).map((key) => {
          const p = leaders[key];
          return (
            <Card key={key} id={key} className="scroll-mt-24 overflow-hidden">
              <div className="bg-secondary px-6 py-4 text-secondary-foreground sm:px-8">
                <h2 className="text-lg font-bold sm:text-xl">{p.title[lang]}</h2>
                <span className="mt-2 block h-1 w-12 rounded-full bg-accent" />
              </div>
              <CardContent className="p-6 sm:p-8">
                <div className="mb-6 flex items-center gap-4">
                  <LeaderPhoto
                    src={p.photo}
                    name={p.name}
                    className="size-24 rounded-2xl ring-2 ring-accent ring-offset-2 ring-offset-card sm:size-28"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold uppercase tracking-wider text-primary">{p.role[lang]}</p>
                    <h3 className="text-lg font-bold leading-snug sm:text-xl">{p.name}</h3>
                  </div>
                </div>

                <div lang="bn" className="space-y-4 text-base leading-8 text-foreground/90">
                  {p.message.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                  {p.closing ? <p className="font-medium">{p.closing}</p> : null}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </Container>
  );
}
