// Mock data layer. Every function is async and slightly delayed so loading
// skeletons are real. Swap the bodies for fetch() calls to the real backend later.
import { notices, type Notice, type NoticeCategory } from "@/data/notices";
import { teachers, type Teacher } from "@/data/teachers";
import { students, type Student, STUDENTS_PER_SECTION } from "@/data/students";
import { buildClassSheets, type Marksheet } from "@/data/results";
import { buildRoutine, type DayRoutine } from "@/data/routines";
import { classNumbers, sections } from "@/data/subjects";

const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));

const byDate = (a: Notice, b: Notice) => b.date.localeCompare(a.date);

/* ---------- Notices ---------- */

/** Urgent notices first, then the latest others, for the top marquee. */
export async function getTickerNotices(limit = 6): Promise<Notice[]> {
  await delay(80);
  const sorted = [...notices].sort(byDate);
  return [...sorted.filter((n) => n.urgent), ...sorted.filter((n) => !n.urgent)].slice(0, limit);
}

export async function getPinnedNotices(limit = 4): Promise<Notice[]> {
  await delay();
  return [...notices].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || byDate(a, b)).slice(0, limit);
}

export async function getNotices(filter: { q?: string; category?: NoticeCategory }): Promise<Notice[]> {
  await delay();
  const q = filter.q?.trim().toLowerCase();
  return notices
    .filter((n) => !filter.category || n.category === filter.category)
    .filter((n) => !q || `${n.title.en} ${n.title.bn} ${n.body.en} ${n.body.bn}`.toLowerCase().includes(q))
    .sort(byDate);
}

export async function getNotice(id: string): Promise<Notice | null> {
  await delay(250);
  return notices.find((n) => n.id === id) ?? null;
}

/* ---------- Teachers ---------- */

export async function getTeachers(filter: { q?: string; department?: string }): Promise<Teacher[]> {
  await delay();
  const q = filter.q?.trim().toLowerCase();
  return teachers
    .filter((t) => !filter.department || t.department === filter.department)
    .filter((t) => !q || `${t.name.en} ${t.name.bn} ${t.subject.en}`.toLowerCase().includes(q));
}

export async function getTeacher(id: string): Promise<Teacher | null> {
  await delay(250);
  return teachers.find((t) => t.id === id) ?? null;
}

export function teacherName(id: string) {
  return teachers.find((t) => t.id === id)?.name;
}

/* ---------- Students ---------- */

export async function getClassSummaries() {
  await delay(250);
  return classNumbers.map((classNo) => ({
    classNo,
    sections: sections.length,
    total: sections.length * STUDENTS_PER_SECTION,
  }));
}

export async function getStudents(filter: {
  classNo: number;
  section?: string;
  shift?: string;
  q?: string;
}): Promise<Student[]> {
  await delay();
  const q = filter.q?.trim().toLowerCase();
  return students
    .filter((s) => s.classNo === filter.classNo)
    .filter((s) => !filter.section || s.section === filter.section)
    .filter((s) => !filter.shift || s.shift === filter.shift)
    .filter((s) => !q || `${s.name.en} ${s.name.bn} ${s.id} ${s.roll}`.toLowerCase().includes(q));
}

export async function getStudent(id: string): Promise<Student | null> {
  await delay(250);
  return students.find((s) => s.id === id) ?? null;
}

/* ---------- Results ---------- */

export async function getMarksheet(examId: string, classNo: number, query: string): Promise<Marksheet | null> {
  await delay(450);
  const q = query.trim().toUpperCase();
  if (!q) return null;
  return (
    buildClassSheets(examId, classNo).find(
      (m) => m.student.id === q || String(m.student.roll) === q.replace(/^0+/, ""),
    ) ?? null
  );
}

export async function getMeritList(examId: string, classNo: number, limit = 10): Promise<Marksheet[]> {
  await delay(450);
  return buildClassSheets(examId, classNo)
    .filter((m) => m.classPosition !== null)
    .sort((a, b) => a.classPosition! - b.classPosition!)
    .slice(0, limit);
}

export async function getFailList(examId: string, classNo: number): Promise<Marksheet[]> {
  await delay(450);
  return buildClassSheets(examId, classNo).filter((m) => !m.passed);
}

/* ---------- Routines ---------- */

export async function getRoutine(classNo: number, section: string): Promise<DayRoutine[]> {
  await delay(350);
  return buildRoutine(classNo, section);
}
