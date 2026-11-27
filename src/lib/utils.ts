import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(iso: string, lang: "en" | "bn" = "en") {
  return new Date(iso).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Build "/path?a=1&b=2" while skipping empty values. */
export function href(path: string, params: Record<string, string | number | undefined | null>) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && String(v) !== "") sp.set(k, String(v));
  }
  const qs = sp.toString();
  return qs ? `${path}?${qs}` : path;
}

export function toBnDigits(value: string | number) {
  const map = "০১২৩৪৫৬৭৮৯";
  return String(value).replace(/\d/g, (d) => map[Number(d)]);
}

export function num(value: string | number, lang: "en" | "bn") {
  return lang === "bn" ? toBnDigits(value) : String(value);
}
