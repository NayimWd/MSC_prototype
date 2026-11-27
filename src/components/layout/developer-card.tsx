import Link from "next/link";
import { ArrowRight, Code, Globe, Mail, MapPin, Phone } from "lucide-react";
import { getDict } from "@/lib/lang-server";
import { developer } from "@/data/developer";
import { Container } from "@/components/ui/page-header";
import { buttonStyles } from "@/components/ui/button";

export async function DeveloperCard() {
  if (!developer.show) return null;
  const { lang } = await getDict();
  const L = (en: string, bn: string) => (lang === "bn" ? bn : en);

  return (
    <Container className="no-print mt-16">
      <section
        aria-label={L("About this prototype", "এই প্রোটোটাইপ সম্পর্কে")}
        className="flex flex-col gap-5 rounded-2xl border border-border border-l-4 border-l-accent bg-card p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="flex items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <Code className="size-6" />
          </span>
          <div>
            <p className="text-sm text-muted-foreground">
              {L("Prototype designed & developed by", "প্রোটোটাইপ ডিজাইন ও ডেভেলপমেন্ট")}
            </p>
            <p className="text-lg font-bold">{developer.name}</p>
            <p className="flex flex-wrap items-center gap-x-3 text-sm font-medium text-primary">
              {developer.role[lang]}
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <MapPin className="size-3.5" />
                {developer.location[lang]}
              </span>
            </p>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              {L(
                "A concept for the school. Student, notice and result data shown here is sample data.",
                "এটি স্কুলের জন্য একটি ধারণা-প্রোটোটাইপ। এখানকার শিক্ষার্থী, নোটিশ ও ফলাফলের তথ্য নমুনা মাত্র।",
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <a href={`mailto:${developer.email}`} className={buttonStyles("outline", "sm")}>
            <Mail className="size-4" />
            {developer.email}
          </a>
          {developer.phone ? (
            <a href={`tel:${developer.phone}`} className={buttonStyles("outline", "sm")}>
              <Phone className="size-4" />
              {developer.phone}
            </a>
          ) : null}
          <a
            href={developer.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles("outline", "sm")}
          >
            <Globe className="size-4" />
            {L("Portfolio", "পোর্টফোলিও")}
          </a>
          <Link href="/proposal" className={buttonStyles("primary", "sm")}>
            {L("View proposal", "প্রস্তাবনা দেখুন")}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </Container>
  );
}
