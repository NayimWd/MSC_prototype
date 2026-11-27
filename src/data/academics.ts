import type { Lang, L } from "@/lib/i18n";
import { classNumbers, sections, subjects, subjectsForClass } from "@/data/subjects";
import { num, toBnDigits } from "@/lib/utils";

// All numbers and texts in this file are SAMPLE data for the pitch.
// Replace them with the school's real figures later; the pages need no changes.

export const tabs = ["books", "syllabus", "seats", "fees", "dress"] as const;
export type Tab = (typeof tabs)[number];

export const tabLabels: Record<Tab, L> = {
  books: { en: "Book list", bn: "বইয়ের তালিকা" },
  syllabus: { en: "Syllabus", bn: "সিলেবাস" },
  seats: { en: "Seat info", bn: "আসন তথ্য" },
  fees: { en: "Fees", bn: "ফি" },
  dress: { en: "Dress code", bn: "ড্রেস কোড" },
};

/** Money as "৳ 1,500" (English) or "৳ ১,৫০০" (Bangla). */
export function taka(amount: number, lang: Lang) {
  const text = amount.toLocaleString("en-US");
  return `৳ ${lang === "bn" ? toBnDigits(text) : text}`;
}

/* ---------------------------------- Books --------------------------------- */

export type Book = { subject: string; title: L; publisher: string };

export function booksForClass(classNo: number): Book[] {
  const higher = classNo >= 11;
  return subjectsForClass(classNo).map((key) => {
    const name = subjects[key].name;
    const twoPapers = higher && key !== "ict";
    return {
      subject: key,
      title: twoPapers
        ? { en: `${name.en} 1st & 2nd Paper`, bn: `${name.bn} ১ম ও ২য় পত্র` }
        : { en: `${name.en} Textbook`, bn: `${name.bn} পাঠ্যবই` },
      publisher: "NCTB",
    };
  });
}

/* -------------------------------- Syllabus -------------------------------- */

export const termLabels: L[] = [
  { en: "First term", bn: "প্রথম সাময়িক" },
  { en: "Second term", bn: "দ্বিতীয় সাময়িক" },
  { en: "Annual exam", bn: "বার্ষিক পরীক্ষা" },
];

const chapterCount: Record<string, number> = {
  bangla: 12,
  english: 12,
  math: 14,
  science: 12,
  social: 12,
  religion: 10,
  ict: 8,
  physics: 12,
  chemistry: 12,
};

export type ChapterRange = { from: number; to: number };

/** Splits each subject's chapters into three roughly equal parts, one per exam. */
export function syllabusForClass(classNo: number): { subject: string; terms: ChapterRange[] }[] {
  return subjectsForClass(classNo).map((key) => {
    const n = chapterCount[key] ?? 12;
    const a = Math.round(n / 3);
    const b = Math.round((2 * n) / 3);
    return {
      subject: key,
      terms: [
        { from: 1, to: a },
        { from: a + 1, to: b },
        { from: b + 1, to: n },
      ],
    };
  });
}

export function rangeLabel(r: ChapterRange, lang: Lang) {
  const span = r.from === r.to ? num(r.from, lang) : `${num(r.from, lang)}–${num(r.to, lang)}`;
  return lang === "bn" ? `অধ্যায় ${span}` : `Chapters ${span}`;
}

/* ---------------------------------- Seats --------------------------------- */

export type SeatRow = { classNo: number; section: string; capacity: number; filled: number };

// Filled seats per class, in the order of `sections` (A, B).
const filledByClass: Record<number, number[]> = {
  6: [40, 38],
  7: [45, 45],
  8: [44, 41],
  9: [45, 43],
  10: [45, 45],
  11: [30, 26],
  12: [38, 35],
};

export const seatRows: SeatRow[] = classNumbers.flatMap((classNo) =>
  sections.map((section, i) => ({
    classNo,
    section,
    capacity: classNo <= 10 ? 45 : 40,
    filled: filledByClass[classNo][i],
  })),
);

export type SeatStatus = "open" | "few" | "full";

export function seatStatus(vacant: number): SeatStatus {
  if (vacant <= 0) return "full";
  return vacant <= 5 ? "few" : "open";
}

export const seatStatusLabels: Record<SeatStatus, L> = {
  open: { en: "Seats open", bn: "আসন খালি আছে" },
  few: { en: "Few seats left", bn: "অল্প আসন বাকি" },
  full: { en: "Full", bn: "পূর্ণ" },
};

/* ----------------------------------- Fees ---------------------------------- */

export type FeeSet = { admission: number; session: number; tuition: number; exam: number; ict: number };

export const feesByClass: Record<number, FeeSet> = {
  6: { admission: 5000, session: 1500, tuition: 800, exam: 400, ict: 100 },
  7: { admission: 5000, session: 1500, tuition: 850, exam: 400, ict: 100 },
  8: { admission: 5000, session: 1600, tuition: 900, exam: 450, ict: 100 },
  9: { admission: 5500, session: 1800, tuition: 1000, exam: 500, ict: 150 },
  10: { admission: 5500, session: 1800, tuition: 1100, exam: 500, ict: 150 },
  11: { admission: 7000, session: 2500, tuition: 1300, exam: 600, ict: 200 },
  12: { admission: 7000, session: 2500, tuition: 1300, exam: 600, ict: 200 },
};

export const examsPerYear = 3;

/** Tuition, exam, session and ICT fees for one year. The one-time admission fee is not included. */
export function yearlyEstimate(f: FeeSet) {
  return f.tuition * 12 + f.exam * examsPerYear + f.session + f.ict * 12;
}

/* -------------------------------- Dress code ------------------------------- */

export const dressCode: { level: L; boys: L[]; girls: L[] }[] = [
  {
    level: { en: "Class 6–10", bn: "ষষ্ঠ–দশম শ্রেণি" },
    boys: [
      { en: "White shirt with school badge", bn: "স্কুল ব্যাজসহ সাদা শার্ট" },
      { en: "Navy blue trousers", bn: "নেভি ব্লু প্যান্ট" },
      { en: "Black shoes with white socks", bn: "কালো জুতা ও সাদা মোজা" },
      { en: "School belt", bn: "স্কুল বেল্ট" },
    ],
    girls: [
      { en: "White kameez with school badge", bn: "স্কুল ব্যাজসহ সাদা কামিজ" },
      { en: "Navy blue salwar and orna", bn: "নেভি ব্লু সালোয়ার ও ওড়না" },
      { en: "Black shoes with white socks", bn: "কালো জুতা ও সাদা মোজা" },
    ],
  },
  {
    level: { en: "Class 11–12", bn: "একাদশ–দ্বাদশ শ্রেণি" },
    boys: [
      { en: "Sky blue shirt with college badge", bn: "কলেজ ব্যাজসহ আকাশি শার্ট" },
      { en: "Navy blue trousers", bn: "নেভি ব্লু প্যান্ট" },
      { en: "Black shoes", bn: "কালো জুতা" },
    ],
    girls: [
      { en: "Sky blue kameez with college badge", bn: "কলেজ ব্যাজসহ আকাশি কামিজ" },
      { en: "Navy blue salwar and orna", bn: "নেভি ব্লু সালোয়ার ও ওড়না" },
      { en: "Black shoes", bn: "কালো জুতা" },
    ],
  },
];

export const dressRules: L[] = [
  { en: "The uniform must be clean and ironed.", bn: "ইউনিফর্ম পরিষ্কার ও ইস্ত্রি করা হতে হবে।" },
  { en: "Wear the school ID card every day.", bn: "প্রতিদিন স্কুলের আইডি কার্ড পরতে হবে।" },
  { en: "Sports dress is worn on games days only.", bn: "খেলার দিনে শুধু খেলার পোশাক পরা যাবে।" },
  { en: "Keep hair neat and tidy.", bn: "চুল পরিপাটি রাখতে হবে।" },
  { en: "Casual clothes are not allowed on school days.", bn: "স্কুলের দিনে সাধারণ পোশাক পরা যাবে না।" },
];
