import type { L } from "@/lib/i18n";
import { subjectsForClass, sections } from "./subjects";

export const days = ["sun", "mon", "tue", "wed", "thu"] as const;
export type Day = (typeof days)[number];

export const dayLabels: Record<Day, L> = {
  sun: { en: "Sunday", bn: "রবিবার" },
  mon: { en: "Monday", bn: "সোমবার" },
  tue: { en: "Tuesday", bn: "মঙ্গলবার" },
  wed: { en: "Wednesday", bn: "বুধবার" },
  thu: { en: "Thursday", bn: "বৃহস্পতিবার" },
};

// JS getDay(): 0 = Sunday … 4 = Thursday
export function dayFromDate(date: Date): Day | null {
  const d = date.getDay();
  return d >= 0 && d <= 4 ? days[d] : null;
}

export const periods = [
  { n: 1, start: "09:00", end: "09:45" },
  { n: 2, start: "09:45", end: "10:30" },
  { n: 3, start: "10:30", end: "11:15" },
  { n: 4, start: "11:45", end: "12:30" },
  { n: 5, start: "12:30", end: "13:15" },
  { n: 6, start: "13:15", end: "14:00" },
];

export type Slot = { period: number; start: string; end: string; subject: string; teacherId: string };
export type DayRoutine = { day: Day; slots: Slot[] };

// [section A teacher, section B teacher]
const teacherBySubject: Record<string, [string, string]> = {
  bangla: ["t-01", "t-02"],
  english: ["t-03", "t-04"],
  math: ["t-05", "t-06"],
  science: ["t-09", "t-09"],
  social: ["t-10", "t-14"],
  religion: ["t-11", "t-11"],
  ict: ["t-12", "t-13"],
  physics: ["t-07", "t-07"],
  chemistry: ["t-08", "t-08"],
};

export function buildRoutine(classNo: number, section: string): DayRoutine[] {
  const subs = subjectsForClass(classNo);
  const si = Math.max(0, sections.indexOf(section as (typeof sections)[number]));
  return days.map((day, di) => ({
    day,
    slots: periods.map((p, pi) => {
      const subject = subs[(pi + di * 2 + si) % subs.length];
      return { period: p.n, start: p.start, end: p.end, subject, teacherId: teacherBySubject[subject][si] };
    }),
  }));
}
