import Image from "next/image";
import { UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

/** Portrait with an icon fallback for leaders who have no photo configured. */
export function LeaderPhoto({ src, name, className }: { src?: string; name: string; className?: string }) {
  if (!src) {
    return (
      <span className={cn("grid shrink-0 place-items-center bg-primary/10 text-primary", className)}>
        <UserRound className="size-1/2" />
      </span>
    );
  }
  return (
    <Image
      src={src}
      alt={name}
      width={256}
      height={256}
      unoptimized
      className={cn("shrink-0 object-cover ring-1 ring-border", className)}
    />
  );
}
