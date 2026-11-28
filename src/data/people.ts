import type { L } from "@/lib/i18n";
import { leaders } from "@/data/leadership";

// Committee, donors and staff for the /about page.
// SAMPLE data: names, jobs and years are invented for the pitch, except the Chairman
// and the Principal, who come from the school's own text (src/data/leadership.ts).
// The Principal's committee role (Member Secretary) still needs to be confirmed.

export const aboutTabs = ["committee", "donors", "staff"] as const;
export type AboutTab = (typeof aboutTabs)[number];

export const aboutTabLabels: Record<AboutTab, L> = {
  committee: { en: "Committee", bn: "কমিটি" },
  donors: { en: "Donors", bn: "দাতা সদস্য" },
  staff: { en: "Staff", bn: "কর্মচারী" },
};

/* -------------------------------- Committee -------------------------------- */

export type PositionKey = "chairman" | "vice-chairman" | "secretary" | "expert" | "donor" | "guardian" | "teacher";
export type CommitteeGroup = "officers" | "members";

export const positions: Record<PositionKey, { label: L; group: CommitteeGroup }> = {
  chairman: { label: { en: "Chairman", bn: "চেয়ারম্যান" }, group: "officers" },
  "vice-chairman": { label: { en: "Vice-Chairman", bn: "ভাইস চেয়ারম্যান" }, group: "officers" },
  secretary: { label: { en: "Member Secretary", bn: "সদস্য সচিব" }, group: "officers" },
  expert: { label: { en: "Education Expert", bn: "শিক্ষানুরাগী সদস্য" }, group: "members" },
  donor: { label: { en: "Donor Member", bn: "দাতা সদস্য" }, group: "members" },
  guardian: { label: { en: "Guardian Member", bn: "অভিভাবক সদস্য" }, group: "members" },
  teacher: { label: { en: "Teacher Member", bn: "শিক্ষক সদস্য" }, group: "members" },
};

export const committeeGroups: Record<CommitteeGroup, L> = {
  officers: { en: "Office bearers", bn: "পদাধিকারী" },
  members: { en: "Members", bn: "সদস্য" },
};

export type CommitteeMember = {
  id: string;
  name: L;
  position: PositionKey;
  profession: L;
  photo?: string;
  since?: number;
};

export const committee: CommitteeMember[] = [
  {
    id: "c-01",
    name: { en: leaders.chairman.name, bn: leaders.chairman.name },
    position: "chairman",
    profession: { en: "Professor", bn: "অধ্যাপক" },
    photo: leaders.chairman.photo,
  },
  {
    id: "c-02",
    name: { en: "Alhaj Md. Mizanur Rahman", bn: "আলহাজ্ব মোঃ মিজানুর রহমান" },
    position: "vice-chairman",
    profession: { en: "Businessman", bn: "ব্যবসায়ী" },
    since: 2016,
  },
  {
    id: "c-03",
    name: { en: leaders.principal.name, bn: leaders.principal.name },
    position: "secretary",
    profession: { en: "Principal", bn: "অধ্যক্ষ" },
    photo: leaders.principal.photo,
  },
  {
    id: "c-04",
    name: { en: "Prof. Dr. Nurunnahar", bn: "প্রফেসর ডঃ নূরুন্নাহার" },
    position: "expert",
    profession: { en: "Retired professor", bn: "অবসরপ্রাপ্ত অধ্যাপক" },
    since: 2018,
  },
  {
    id: "c-05",
    name: { en: "Engr. Abdur Razzak", bn: "প্রকৌশলী আব্দুর রাজ্জাক" },
    position: "donor",
    profession: { en: "Engineer", bn: "প্রকৌশলী" },
    since: 2017,
  },
  {
    id: "c-06",
    name: { en: "Adv. Salma Khatun", bn: "অ্যাডভোকেট সালমা খাতুন" },
    position: "guardian",
    profession: { en: "Advocate", bn: "আইনজীবী" },
    since: 2022,
  },
  {
    id: "c-07",
    name: { en: "Md. Rafiqul Islam", bn: "মোঃ রফিকুল ইসলাম" },
    position: "guardian",
    profession: { en: "Banker", bn: "ব্যাংকার" },
    since: 2022,
  },
  {
    id: "c-08",
    name: { en: "Anwar Hossain", bn: "আনোয়ার হোসেন" },
    position: "teacher",
    profession: { en: "Senior Teacher, Mathematics", bn: "সিনিয়র শিক্ষক, গণিত" },
    since: 2021,
  },
];

/* ---------------------------------- Donors --------------------------------- */

export type DonorCategory = "facilities" | "library" | "lab" | "scholarship" | "sports";

export const donorCategories: Record<DonorCategory, L> = {
  facilities: { en: "Facilities", bn: "সুযোগ-সুবিধা" },
  library: { en: "Library", bn: "লাইব্রেরি" },
  lab: { en: "Laboratory", bn: "ল্যাবরেটরি" },
  scholarship: { en: "Scholarship", bn: "বৃত্তি" },
  sports: { en: "Sports", bn: "ক্রীড়া" },
};

export type Donor = {
  id: string;
  name: L;
  kind: "person" | "organization";
  category: DonorCategory;
  what: L;
  year: number;
};

// Newest first. No amounts are shown on purpose.
export const donors: Donor[] = [
  {
    id: "d-01",
    name: { en: "Nur Islam Foundation", bn: "নূর ইসলাম ফাউন্ডেশন" },
    kind: "organization",
    category: "sports",
    what: { en: "Sports equipment and playground upgrade", bn: "খেলার সরঞ্জাম ও মাঠ উন্নয়ন" },
    year: 2022,
  },
  {
    id: "d-02",
    name: { en: "Mst. Jahanara Begum", bn: "মোসাঃ জাহানারা বেগম" },
    kind: "person",
    category: "scholarship",
    what: { en: "Scholarship for girl students", bn: "ছাত্রীদের জন্য বৃত্তি" },
    year: 2021,
  },
  {
    id: "d-03",
    name: { en: "Engr. Kamal Uddin", bn: "প্রকৌশলী কামাল উদ্দিন" },
    kind: "person",
    category: "lab",
    what: { en: "Computer lab", bn: "কম্পিউটার ল্যাব" },
    year: 2020,
  },
  {
    id: "d-04",
    name: { en: "Begum Rowshan Ara", bn: "বেগম রওশন আরা" },
    kind: "person",
    category: "scholarship",
    what: { en: "Scholarship fund for meritorious students", bn: "মেধাবী শিক্ষার্থীদের বৃত্তি তহবিল" },
    year: 2019,
  },
  {
    id: "d-05",
    name: { en: "Rahman Trading Company", bn: "রহমান ট্রেডিং কোম্পানি" },
    kind: "organization",
    category: "lab",
    what: { en: "Science lab equipment", bn: "বিজ্ঞানাগারের সরঞ্জাম" },
    year: 2018,
  },
  {
    id: "d-06",
    name: { en: "Dr. Md. Habibur Rahman", bn: "ডাঃ মোঃ হাবিবুর রহমান" },
    kind: "person",
    category: "library",
    what: { en: "Books for the library", bn: "লাইব্রেরির বইয়ের জন্য অনুদান" },
    year: 2017,
  },
  {
    id: "d-07",
    name: { en: "Md. Shahidul Alam", bn: "মোঃ শহিদুল আলম" },
    kind: "person",
    category: "facilities",
    what: { en: "Classroom furniture", bn: "শ্রেণিকক্ষের আসবাবপত্র" },
    year: 2017,
  },
  {
    id: "d-08",
    name: { en: "Alhaj Md. Abdul Latif", bn: "আলহাজ্ব মোঃ আব্দুল লতিফ" },
    kind: "person",
    category: "facilities",
    what: { en: "Support for the main building", bn: "মূল ভবন নির্মাণে সহায়তা" },
    year: 2016,
  },
];

/* ----------------------------------- Staff --------------------------------- */

export type StaffSection = "office" | "library" | "lab" | "support";

export const staffSections: Record<StaffSection, L> = {
  office: { en: "Office", bn: "অফিস" },
  library: { en: "Library", bn: "লাইব্রেরি" },
  lab: { en: "Laboratory", bn: "ল্যাবরেটরি" },
  support: { en: "Support staff", bn: "সহায়ক কর্মী" },
};

export type StaffMember = { id: string; name: L; designation: L; section: StaffSection; joined: number };

export const staff: StaffMember[] = [
  { id: "s-01", name: { en: "Md. Golam Mostafa", bn: "মোঃ গোলাম মোস্তফা" }, designation: { en: "Head Clerk", bn: "প্রধান সহকারী" }, section: "office", joined: 2012 },
  { id: "s-02", name: { en: "Md. Sohel Rana", bn: "মোঃ সোহেল রানা" }, designation: { en: "Accountant", bn: "হিসাবরক্ষক" }, section: "office", joined: 2014 },
  { id: "s-03", name: { en: "Rina Parvin", bn: "রিনা পারভীন" }, designation: { en: "Office Assistant", bn: "অফিস সহকারী" }, section: "office", joined: 2016 },
  { id: "s-04", name: { en: "Tania Akter", bn: "তানিয়া আক্তার" }, designation: { en: "Receptionist", bn: "রিসিপশনিস্ট" }, section: "office", joined: 2019 },
  { id: "s-05", name: { en: "Md. Shamsul Haque", bn: "মোঃ শামসুল হক" }, designation: { en: "Librarian", bn: "গ্রন্থাগারিক" }, section: "library", joined: 2013 },
  { id: "s-06", name: { en: "Nasrin Sultana", bn: "নাসরিন সুলতানা" }, designation: { en: "Library Assistant", bn: "লাইব্রেরি সহকারী" }, section: "library", joined: 2018 },
  { id: "s-07", name: { en: "Md. Alamgir Hossain", bn: "মোঃ আলমগীর হোসেন" }, designation: { en: "Lab Assistant", bn: "ল্যাব সহকারী" }, section: "lab", joined: 2015 },
  { id: "s-08", name: { en: "Md. Jahangir Alam", bn: "মোঃ জাহাঙ্গীর আলম" }, designation: { en: "ICT Lab Assistant", bn: "আইসিটি ল্যাব সহকারী" }, section: "lab", joined: 2020 },
  { id: "s-09", name: { en: "Md. Rafiq Mia", bn: "মোঃ রফিক মিয়া" }, designation: { en: "Office Attendant", bn: "অফিস সহায়ক" }, section: "support", joined: 2012 },
  { id: "s-10", name: { en: "Md. Abul Kalam", bn: "মোঃ আবুল কালাম" }, designation: { en: "Security Guard", bn: "নিরাপত্তা প্রহরী" }, section: "support", joined: 2016 },
  { id: "s-11", name: { en: "Momena Khatun", bn: "মোমেনা খাতুন" }, designation: { en: "Cleaner", bn: "পরিচ্ছন্নতা কর্মী" }, section: "support", joined: 2017 },
];
