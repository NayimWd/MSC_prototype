import type { L } from "@/lib/i18n";

export type Teacher = {
  id: string;
  name: L;
  designation: L;
  department: string; // key of departments
  subject: L;
  qualification: string;
  joined: number;
  phone: string;
  email: string;
};

const asst: L = { en: "Assistant Teacher", bn: "সহকারী শিক্ষক" };
const senior: L = { en: "Senior Teacher", bn: "সিনিয়র শিক্ষক" };
const asstProf: L = { en: "Assistant Professor", bn: "সহকারী অধ্যাপক" };
const lecturer: L = { en: "Lecturer", bn: "প্রভাষক" };

// Sample data only — invented names for the prototype.
export const teachers: Teacher[] = [
  { id: "t-01", name: { en: "Md. Abdul Karim", bn: "মোঃ আব্দুল করিম" }, designation: senior, department: "bangla", subject: { en: "Bangla", bn: "বাংলা" }, qualification: "M.A. in Bangla", joined: 2008, phone: "01XXX-000001", email: "teacher01@example.com" },
  { id: "t-02", name: { en: "Rokeya Sultana", bn: "রোকেয়া সুলতানা" }, designation: asst, department: "bangla", subject: { en: "Bangla", bn: "বাংলা" }, qualification: "M.A. in Bangla", joined: 2014, phone: "01XXX-000002", email: "teacher02@example.com" },
  { id: "t-03", name: { en: "Mahbubur Rahman", bn: "মাহবুবুর রহমান" }, designation: asstProf, department: "english", subject: { en: "English", bn: "ইংরেজি" }, qualification: "M.A. in English", joined: 2010, phone: "01XXX-000003", email: "teacher03@example.com" },
  { id: "t-04", name: { en: "Shirin Akter", bn: "শিরীন আক্তার" }, designation: asst, department: "english", subject: { en: "English", bn: "ইংরেজি" }, qualification: "B.A. (Hons) in English", joined: 2016, phone: "01XXX-000004", email: "teacher04@example.com" },
  { id: "t-05", name: { en: "Anwar Hossain", bn: "আনোয়ার হোসেন" }, designation: senior, department: "math", subject: { en: "Mathematics", bn: "গণিত" }, qualification: "M.Sc. in Mathematics", joined: 2009, phone: "01XXX-000005", email: "teacher05@example.com" },
  { id: "t-06", name: { en: "Nasima Begum", bn: "নাসিমা বেগম" }, designation: asst, department: "math", subject: { en: "Mathematics", bn: "গণিত" }, qualification: "M.Sc. in Mathematics", joined: 2015, phone: "01XXX-000006", email: "teacher06@example.com" },
  { id: "t-07", name: { en: "Dr. Shafiqul Islam", bn: "ডঃ শফিকুল ইসলাম" }, designation: asstProf, department: "science", subject: { en: "Physics", bn: "পদার্থবিজ্ঞান" }, qualification: "Ph.D. in Physics", joined: 2011, phone: "01XXX-000007", email: "teacher07@example.com" },
  { id: "t-08", name: { en: "Farida Yasmin", bn: "ফরিদা ইয়াসমিন" }, designation: lecturer, department: "science", subject: { en: "Chemistry", bn: "রসায়ন" }, qualification: "M.Sc. in Chemistry", joined: 2017, phone: "01XXX-000008", email: "teacher08@example.com" },
  { id: "t-09", name: { en: "Zahidul Haque", bn: "জাহিদুল হক" }, designation: asst, department: "science", subject: { en: "General Science", bn: "বিজ্ঞান" }, qualification: "B.Sc. in Biology", joined: 2018, phone: "01XXX-000009", email: "teacher09@example.com" },
  { id: "t-10", name: { en: "Mst. Rehana Parvin", bn: "মোছাঃ রেহানা পারভীন" }, designation: asst, department: "social", subject: { en: "Social Science", bn: "সমাজ বিজ্ঞান" }, qualification: "M.S.S. in Political Science", joined: 2013, phone: "01XXX-000010", email: "teacher10@example.com" },
  { id: "t-11", name: { en: "Md. Hafizur Rahman", bn: "মোঃ হাফিজুর রহমান" }, designation: senior, department: "religion", subject: { en: "Islam & Moral Education", bn: "ইসলাম ও নৈতিক শিক্ষা" }, qualification: "Kamil, M.A. in Islamic Studies", joined: 2007, phone: "01XXX-000011", email: "teacher11@example.com" },
  { id: "t-12", name: { en: "Tanvir Ahmed", bn: "তানভীর আহমেদ" }, designation: lecturer, department: "ict", subject: { en: "ICT", bn: "তথ্য ও যোগাযোগ প্রযুক্তি" }, qualification: "B.Sc. in CSE", joined: 2019, phone: "01XXX-000012", email: "teacher12@example.com" },
  { id: "t-13", name: { en: "Sabina Yeasmin", bn: "সাবিনা ইয়াসমিন" }, designation: asst, department: "ict", subject: { en: "ICT", bn: "তথ্য ও যোগাযোগ প্রযুক্তি" }, qualification: "B.Sc. in CSE", joined: 2020, phone: "01XXX-000013", email: "teacher13@example.com" },
  { id: "t-14", name: { en: "Kamrul Hasan", bn: "কামরুল হাসান" }, designation: asst, department: "social", subject: { en: "Social Science", bn: "সমাজ বিজ্ঞান" }, qualification: "M.A. in History", joined: 2012, phone: "01XXX-000014", email: "teacher14@example.com" },
];
