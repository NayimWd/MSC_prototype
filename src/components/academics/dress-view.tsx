import { Check, Shirt } from "lucide-react";
import { dressCode, dressRules } from "@/data/academics";
import { Card, CardContent } from "@/components/ui/card";
import { ViewCard } from "./view-card";
import type { L, Lang } from "@/lib/i18n";

function Items({ title, items, lang }: { title: string; items: L[]; lang: Lang }) {
  return (
    <div>
      <h3 className="mb-2 flex items-center gap-2 font-semibold text-primary">
        <Shirt className="size-4" />
        {title}
      </h3>
      <ul className="space-y-1.5 text-sm">
        {items.map((item) => (
          <li key={item.en} className="flex items-start gap-2">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
            {item[lang]}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DressView({ lang }: { lang: Lang }) {
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {dressCode.map((d) => (
          <ViewCard key={d.level.en} title={`${d.level[lang]} — ${L("Uniform", "ইউনিফর্ম")}`}>
            <div className="grid gap-5 p-5 sm:grid-cols-2">
              <Items title={L("Boys", "ছেলেরা")} items={d.boys} lang={lang} />
              <Items title={L("Girls", "মেয়েরা")} items={d.girls} lang={lang} />
            </div>
          </ViewCard>
        ))}
      </div>

      <Card className="border-t-4 border-t-accent">
        <CardContent>
          <h2 className="mb-3 font-bold">{L("General rules", "সাধারণ নিয়ম")}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {dressRules.map((r) => (
              <li key={r.en} className="flex items-start gap-3 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-success" />
                {r[lang]}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
