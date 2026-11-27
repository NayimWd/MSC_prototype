import type { L } from "@/lib/i18n";
import { students, type Student } from "./students";
import { subjectsForClass } from "./subjects";

export type Exam = { id: string; name: L };

export const exams: Exam[] = [
  { id: "half-yearly-2026", name: { en: "Half-Yearly Examination 2026", bn: "অর্ধবার্ষিক পরীক্ষা ২০২৬" } },
  { id: "annual-2025", name: { en: "Annual Examination 2025", bn: "বার্ষিক পরীক্ষা ২০২৫" } },
];

export type MarkRow = { key: string; marks: number; grade: string; point: number };

export type Marksheet = {
  student: Student;
  examId: string;
  rows: MarkRow[];
  total: number;
  gpa: number;
  grade: string;
  passed: boolean;
  classPosition: number | null;
  classSize: number;
};

function hash(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function gradeFor(marks: number): { grade: string; point: number } {
  if (marks >= 80) return { grade: "A+", point: 5 };
  if (marks >= 70) return { grade: "A", point: 4 };
  if (marks >= 60) return { grade: "A-", point: 3.5 };
  if (marks >= 50) return { grade: "B", point: 3 };
  if (marks >= 40) return { grade: "C", point: 2 };
  if (marks >= 33) return { grade: "D", point: 1 };
  return { grade: "F", point: 0 };
}

function overallGrade(gpa: number) {
  if (gpa >= 5) return "A+";
  if (gpa >= 4) return "A";
  if (gpa >= 3.5) return "A-";
  if (gpa >= 3) return "B";
  if (gpa >= 2) return "C";
  if (gpa >= 1) return "D";
  return "F";
}

function compute(student: Student, examId: string): Omit<Marksheet, "classPosition" | "classSize"> {
  const keys = subjectsForClass(student.classNo);
  const rows: MarkRow[] = keys.map((key) => {
    const r = hash(`${student.id}|${examId}|${key}`) % 100;
    const marks = r < 3 ? 20 + (r % 13) : Math.round(45 + r * 0.54);
    return { key, marks, ...gradeFor(marks) };
  });
  const passed = rows.every((row) => row.point > 0);
  const total = rows.reduce((s, row) => s + row.marks, 0);
  const gpa = passed ? Math.min(5, Math.round((rows.reduce((s, row) => s + row.point, 0) / rows.length) * 100) / 100) : 0;
  return { student, examId, rows, total, gpa, grade: overallGrade(gpa), passed };
}

const cache = new Map<string, Marksheet[]>();

export function buildClassSheets(examId: string, classNo: number): Marksheet[] {
  const key = `${examId}|${classNo}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const sheets = students.filter((s) => s.classNo === classNo).map((s) => compute(s, examId));
  const ranked = sheets
    .filter((s) => s.passed)
    .sort((a, b) => b.total - a.total || a.student.roll - b.student.roll);

  const result: Marksheet[] = sheets.map((s) => {
    const idx = ranked.indexOf(s);
    return { ...s, classPosition: idx === -1 ? null : idx + 1, classSize: sheets.length };
  });
  cache.set(key, result);
  return result;
}
