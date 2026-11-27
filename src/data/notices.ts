import type { L } from "@/lib/i18n";

export type NoticeCategory = "exam" | "holiday" | "admission" | "circular" | "event";

export type Notice = {
  id: string;
  category: NoticeCategory;
  date: string; // ISO
  pinned?: boolean;
  urgent?: boolean;
  title: L;
  body: L;
  attachment?: { name: string; size: string };
};

export const categoryLabels: Record<NoticeCategory, L> = {
  exam: { en: "Exam", bn: "পরীক্ষা" },
  holiday: { en: "Holiday", bn: "ছুটি" },
  admission: { en: "Admission", bn: "ভর্তি" },
  circular: { en: "Circular", bn: "বিজ্ঞপ্তি" },
  event: { en: "Event", bn: "অনুষ্ঠান" },
};

export const notices: Notice[] = [
  {
    id: "annual-exam-routine-2026",
    category: "exam",
    date: "2026-11-20",
    pinned: true,
    urgent: true,
    title: { en: "Annual examination routine published", bn: "বার্ষিক পরীক্ষার রুটিন প্রকাশ" },
    body: {
      en: "The routine for the annual examination has been published. Students are advised to collect their admit cards from the office one week before the exam begins and to arrive at least 20 minutes early on every exam day.",
      bn: "বার্ষিক পরীক্ষার রুটিন প্রকাশ করা হয়েছে। পরীক্ষা শুরুর এক সপ্তাহ আগে অফিস থেকে প্রবেশপত্র সংগ্রহ করতে এবং প্রতিদিন অন্তত ২০ মিনিট আগে উপস্থিত হতে নির্দেশ দেওয়া হলো।",
    },
    attachment: { name: "annual-exam-routine.pdf", size: "420 KB" },
  },
  {
    id: "admission-2027-open",
    category: "admission",
    date: "2026-11-18",
    pinned: true,
    title: { en: "Admission for 2027 session is now open", bn: "২০২৭ শিক্ষাবর্ষে ভর্তি কার্যক্রম শুরু" },
    body: {
      en: "Applications for the 2027 academic session are open for Class 6 to Class 11. Guardians may collect the form from the office or submit an inquiry online. Seats are limited.",
      bn: "২০২৭ শিক্ষাবর্ষের জন্য ষষ্ঠ থেকে একাদশ শ্রেণিতে ভর্তির আবেদন শুরু হয়েছে। অভিভাবকগণ অফিস থেকে ফরম সংগ্রহ করতে পারবেন। আসন সীমিত।",
    },
    attachment: { name: "admission-guideline-2027.pdf", size: "310 KB" },
  },
  {
    id: "winter-vacation-2026",
    category: "holiday",
    date: "2026-11-15",
    urgent: true,
    title: { en: "Winter vacation announced", bn: "শীতকালীন ছুটির ঘোষণা" },
    body: {
      en: "The institution will remain closed for the winter vacation as per the academic calendar. Classes will resume on the date mentioned in the attached circular.",
      bn: "একাডেমিক ক্যালেন্ডার অনুযায়ী শীতকালীন ছুটিতে প্রতিষ্ঠান বন্ধ থাকবে। সংযুক্ত বিজ্ঞপ্তিতে উল্লিখিত তারিখ থেকে ক্লাস পুনরায় শুরু হবে।",
    },
    attachment: { name: "winter-vacation.pdf", size: "150 KB" },
  },
  {
    id: "half-yearly-result-2026",
    category: "exam",
    date: "2026-11-10",
    title: { en: "Half-yearly examination results published", bn: "অর্ধবার্ষিক পরীক্ষার ফলাফল প্রকাশ" },
    body: {
      en: "Half-yearly results are now available online. Use the Results page with your class and roll number or student ID to view and print your marksheet.",
      bn: "অর্ধবার্ষিক পরীক্ষার ফলাফল অনলাইনে পাওয়া যাচ্ছে। ফলাফল পাতায় শ্রেণি ও রোল অথবা শিক্ষার্থী আইডি দিয়ে মার্কশিট দেখুন ও প্রিন্ট করুন।",
    },
  },
  {
    id: "annual-sports-2026",
    category: "event",
    date: "2026-11-05",
    title: { en: "Annual sports and prize giving", bn: "বার্ষিক ক্রীড়া ও পুরস্কার বিতরণী" },
    body: {
      en: "The annual sports competition and prize-giving ceremony will be held on the school field. All students must wear the sports dress. Guardians are warmly invited.",
      bn: "স্কুল মাঠে বার্ষিক ক্রীড়া প্রতিযোগিতা ও পুরস্কার বিতরণী অনুষ্ঠিত হবে। সকল শিক্ষার্থীকে ক্রীড়া পোশাক পরতে হবে। অভিভাবকগণ আমন্ত্রিত।",
    },
  },
  {
    id: "fee-payment-deadline",
    category: "circular",
    date: "2026-10-28",
    title: { en: "Tuition fee payment deadline", bn: "টিউশন ফি পরিশোধের শেষ তারিখ" },
    body: {
      en: "Guardians are requested to clear the due tuition fee by the end of the month to avoid late charges. Fee receipts can be collected from the accounts office.",
      bn: "বিলম্ব ফি এড়াতে অভিভাবকদের মাসের শেষ দিনের মধ্যে বকেয়া টিউশন ফি পরিশোধ করার অনুরোধ করা হলো। ফি রশিদ হিসাব শাখা থেকে সংগ্রহ করা যাবে।",
    },
    attachment: { name: "fee-circular.pdf", size: "95 KB" },
  },
  {
    id: "parent-teacher-meeting",
    category: "event",
    date: "2026-10-20",
    title: { en: "Parent–teacher meeting", bn: "অভিভাবক–শিক্ষক সভা" },
    body: {
      en: "A parent–teacher meeting will be held class-wise to discuss student progress. Please check the attached schedule for your child's class.",
      bn: "শিক্ষার্থীদের অগ্রগতি নিয়ে আলোচনার জন্য শ্রেণিভিত্তিক অভিভাবক–শিক্ষক সভা অনুষ্ঠিত হবে। আপনার সন্তানের শ্রেণির সময়সূচি সংযুক্ত ফাইলে দেখুন।",
    },
    attachment: { name: "ptm-schedule.pdf", size: "120 KB" },
  },
  {
    id: "science-fair-2026",
    category: "event",
    date: "2026-10-12",
    title: { en: "Science & technology fair", bn: "বিজ্ঞান ও প্রযুক্তি মেলা" },
    body: {
      en: "Students from Class 6 to Class 12 are invited to showcase projects at the science and technology fair. Register with your class teacher.",
      bn: "বিজ্ঞান ও প্রযুক্তি মেলায় ষষ্ঠ থেকে দ্বাদশ শ্রেণির শিক্ষার্থীরা প্রকল্প প্রদর্শন করতে পারবে। শ্রেণি শিক্ষকের কাছে নিবন্ধন করুন।",
    },
  },
  {
    id: "uniform-guideline",
    category: "circular",
    date: "2026-09-30",
    title: { en: "Reminder: dress code guideline", bn: "স্মরণ করিয়ে দেওয়া: পোশাকবিধি" },
    body: {
      en: "All students must attend school in the prescribed uniform with an identity card. Students without proper dress may not be allowed into class.",
      bn: "সকল শিক্ষার্থীকে নির্ধারিত ইউনিফর্ম ও পরিচয়পত্রসহ উপস্থিত হতে হবে। যথাযথ পোশাক ছাড়া ক্লাসে প্রবেশ নাও করতে দেওয়া হতে পারে।",
    },
  },
  {
    id: "victory-day-holiday",
    category: "holiday",
    date: "2026-12-10",
    title: { en: "Victory Day holiday", bn: "বিজয় দিবসের ছুটি" },
    body: {
      en: "The institution will remain closed on Victory Day, 16 December. Students are encouraged to take part in the local programmes.",
      bn: "১৬ ডিসেম্বর বিজয় দিবস উপলক্ষে প্রতিষ্ঠান বন্ধ থাকবে। শিক্ষার্থীদের স্থানীয় অনুষ্ঠানে অংশ নিতে উৎসাহিত করা হচ্ছে।",
    },
  },
];
