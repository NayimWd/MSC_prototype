import type { L } from "@/lib/i18n";
import { classNumbers, sections, type Shift } from "./subjects";

export type Student = {
  id: string; // e.g. IMSC-08A-03
  name: L;
  gender: "male" | "female";
  classNo: number;
  section: string;
  shift: Shift;
  roll: number;
  guardian: L;
  phone: string;
  address: L;
};

type Pair = { en: string; bn: string };

const maleFirst: Pair[] = [
  { en: "Arif", bn: "আরিফ" },
  { en: "Tanvir", bn: "তানভীর" },
  { en: "Rakib", bn: "রাকিব" },
  { en: "Mehedi", bn: "মেহেদী" },
  { en: "Shakib", bn: "সাকিব" },
  { en: "Imran", bn: "ইমরান" },
  { en: "Sabbir", bn: "সাব্বির" },
  { en: "Rubel", bn: "রুবেল" },
];
const femaleFirst: Pair[] = [
  { en: "Nusrat", bn: "নুসরাত" },
  { en: "Sumaiya", bn: "সুমাইয়া" },
  { en: "Farhana", bn: "ফারহানা" },
  { en: "Jannatul", bn: "জান্নাতুল" },
  { en: "Tasnim", bn: "তাসনিম" },
  { en: "Mim", bn: "মিম" },
  { en: "Ayesha", bn: "আয়েশা" },
  { en: "Maliha", bn: "মালিহা" },
];
const maleLast: Pair[] = [
  { en: "Hossain", bn: "হোসেন" },
  { en: "Rahman", bn: "রহমান" },
  { en: "Islam", bn: "ইসলাম" },
  { en: "Ahmed", bn: "আহমেদ" },
];
const femaleLast: Pair[] = [
  { en: "Akter", bn: "আক্তার" },
  { en: "Khatun", bn: "খাতুন" },
  { en: "Begum", bn: "বেগম" },
  { en: "Sultana", bn: "সুলতানা" },
];
const areas: L[] = [
  { en: "Sherpur Road, Bogura", bn: "শেরপুর রোড, বগুড়া" },
  { en: "Jaleswaritala, Bogura", bn: "জলেশ্বরীতলা, বগুড়া" },
  { en: "Satmatha, Bogura", bn: "সাতমাথা, বগুড়া" },
  { en: "Thonthonia, Bogura", bn: "ঠনঠনিয়া, বগুড়া" },
];

export const STUDENTS_PER_SECTION = 10;

export function makeStudentId(classNo: number, section: string, roll: number) {
  return `IMSC-${String(classNo).padStart(2, "0")}${section}-${String(roll).padStart(2, "0")}`;
}

function build(): Student[] {
  const out: Student[] = [];
  for (const classNo of classNumbers) {
    sections.forEach((section, si) => {
      for (let roll = 1; roll <= STUDENTS_PER_SECTION; roll++) {
        const seed = classNo * 31 + si * 17 + roll * 7;
        const gender = seed % 2 === 0 ? "male" : "female";
        const first = (gender === "male" ? maleFirst : femaleFirst)[seed % 8];
        const last = (gender === "male" ? maleLast : femaleLast)[(seed >> 1) % 4];
        const fatherFirst = maleFirst[(seed * 3) % 8];
        out.push({
          id: makeStudentId(classNo, section, roll),
          name: { en: `${first.en} ${last.en}`, bn: `${first.bn} ${last.bn}` },
          gender,
          classNo,
          section,
          shift: si === 0 ? "morning" : "day",
          roll,
          guardian: {
            en: `${fatherFirst.en} ${maleLast[(seed >> 2) % 4].en}`,
            bn: `${fatherFirst.bn} ${maleLast[(seed >> 2) % 4].bn}`,
          },
          phone: `017${String(10000000 + ((seed * 7919) % 89999999))}`,
          address: areas[seed % areas.length],
        });
      }
    });
  }
  return out;
}

// Sample data only — generated, not real students.
export const students: Student[] = build();

export function maskPhone(phone: string) {
  return phone.slice(0, 3) + "•••••" + phone.slice(-3);
}
