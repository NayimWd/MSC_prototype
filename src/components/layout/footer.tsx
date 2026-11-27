import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { getDict } from "@/lib/lang-server";
import { school } from "@/data/school";

export async function Footer() {
  const { lang, t } = await getDict();

  return (
    <footer className="mt-12 border-t-2 border-t-accent border-x-0 border-b-0 bg-card">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2">
        <div className="flex items-start gap-4">
          <Image
            src="/logo.jpg"
            alt=""
            width={64}
            height={64}
            unoptimized
            className="size-16 shrink-0 rounded-xl bg-white object-contain"
          />
          <div>
            <p className="text-lg font-bold">{t.schoolName}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              EIIN: {school.eiin} · {lang === "bn" ? "স্থাপিত" : "Est."} {lang === "bn" ? "২০১৬" : school.established}
            </p>
          </div>
        </div>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            {school.address[lang]}
          </li>
          <li className="flex items-center gap-2">
            <Phone className="size-4 shrink-0" />
            <a href={`tel:${school.phone}`} className="hover:text-foreground hover:underline">
              {school.phone}
            </a>
          </li>
          <li className="flex items-center gap-2">
            <Mail className="size-4 shrink-0" />
            <a href={`mailto:${school.email}`} className="hover:text-foreground hover:underline">
              {school.email}
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        {t.common.sampleData} · © {new Date().getFullYear()} {t.schoolName}
      </div>
    </footer>
  );
}
