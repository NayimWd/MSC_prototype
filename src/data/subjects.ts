import type { L } from "@/lib/i18n";

export type Subject = { key: string; name: L; department: string };

export const subjects: Record<string, Subject> = {
  bangla: { key: "bangla", name: { en: "Bangla", bn: "বাংলা" }, department: "bangla" },
  english: { key: "english", name: { en: "English", bn: "ইংরেজি" }, department: "english" },
  math: { key: "math", name: { en: "Mathematics", bn: "গণিত" }, department: "math" },
  science: { key: "science", name: { en: "General Science", bn: "বিজ্ঞান" }, department: "science" },
  social: { key: "social", name: { en: "Social Science", bn: "সমাজ বিজ্ঞান" }, department: "social" },
  religion: { key: "religion", name: { en: "Religion", bn: "ধর্ম" }, department: "religion" },
  ict: { key: "ict", name: { en: "ICT", bn: "তথ্য ও যোগাযোগ প্রযুক্তি" }, department: "ict" },
  physics: { key: "physics", name: { en: "Physics", bn: "পদার্থবিজ্ঞান" }, department: "science" },
  chemistry: { key: "chemistry", name: { en: "Chemistry", bn: "রসায়ন" }, department: "science" },
};

export const departments: Record<string, L> = {
  bangla: { en: "Bangla", bn: "বাংলা" },
  english: { en: "English", bn: "ইংরেজি" },
  math: { en: "Mathematics", bn: "গণিত" },
  science: { en: "Science", bn: "বিজ্ঞান" },
  social: { en: "Social Science", bn: "সমাজ বিজ্ঞান" },
  religion: { en: "Religion", bn: "ধর্ম" },
  ict: { en: "ICT", bn: "আইসিটি" },
};

export const classNumbers = [6, 7, 8, 9, 10, 11, 12] as const;
export const sections = ["A", "B"] as const;
export const shifts = ["morning", "day"] as const;

export type Shift = (typeof shifts)[number];

export const shiftLabels: Record<Shift, L> = {
  morning: { en: "Morning", bn: "প্রভাতি" },
  day: { en: "Day", bn: "দিবা" },
};

export function subjectsForClass(classNo: number): string[] {
  return classNo <= 10
    ? ["bangla", "english", "math", "science", "social", "religion", "ict"]
    : ["bangla", "english", "ict", "physics", "chemistry", "math"];
}

export function classLabel(classNo: number, lang: "en" | "bn") {
  const bn = ["", "", "", "", "", "", "ষষ্ঠ", "সপ্তম", "অষ্টম", "নবম", "দশম", "একাদশ", "দ্বাদশ"];
  return lang === "bn" ? `${bn[classNo]} শ্রেণি` : `Class ${classNo}`;
}
