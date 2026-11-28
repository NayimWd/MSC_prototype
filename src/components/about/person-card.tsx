import type { ReactNode } from "react";
import { Building2, Heart } from "lucide-react";
import { LeaderPhoto } from "@/components/shared/leader-photo";
import { cn } from "@/lib/utils";

const avatarBase = "grid size-14 shrink-0 place-items-center rounded-full bg-primary/10 text-primary";

// Titles and honorifics that should not become the initials.
const skip = /^(md\.?|mst\.?|dr\.?|prof\.?|professor|engr\.?|adv\.?|alhaj|begum|mrs?\.?)$/i;

function initials(name: string) {
  return name
    .split(" ")
    .filter((w) => w && !skip.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

export function Avatar({
  name,
  photo,
  kind,
}: {
  name: string;
  photo?: string;
  kind?: "person" | "organization";
}) {
  if (photo) return <LeaderPhoto src={photo} name={name} className="size-14 rounded-full" />;
  if (kind === "organization")
    return (
      <span className={avatarBase}>
        <Building2 className="size-6" />
      </span>
    );
  if (kind === "person")
    return (
      <span className={avatarBase}>
        <Heart className="size-6" />
      </span>
    );
  return <span className={cn(avatarBase, "text-lg font-bold")}>{initials(name)}</span>;
}

export function PersonCard({
  avatar,
  title,
  subtitle,
  badges,
  meta,
}: {
  avatar: ReactNode;
  title: string;
  subtitle?: string;
  badges?: ReactNode;
  meta?: string;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
      {avatar}
      <div className="min-w-0 flex-1">
        <p className="font-semibold leading-snug">{title}</p>
        {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
        {badges ? <div className="mt-2 flex flex-wrap gap-1.5">{badges}</div> : null}
        {meta ? <p className="mt-2 text-xs text-muted-foreground">{meta}</p> : null}
      </div>
    </div>
  );
}
