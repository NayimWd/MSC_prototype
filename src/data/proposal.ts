import type { L } from "@/lib/i18n";

// Content of the /proposal page. Edit text and `status` here; the page needs no changes.
// status: "built" = in this prototype, "partial" = some parts built, "planned" = not built yet.
export type Status = "built" | "partial" | "planned";

export type Feature = { title: L; text: L; status: Status };

export const existingGroups: { title: L; items: L }[] = [
  {
    title: { en: "Home feeds", bn: "হোম পেজ" },
    items: {
      en: "News, notice board, important links, welcome message, visit counter",
      bn: "সংবাদ, নোটিশ বোর্ড, গুরুত্বপূর্ণ লিংক, স্বাগত বার্তা, ভিজিটর কাউন্টার",
    },
  },
  {
    title: { en: "About the school", bn: "প্রতিষ্ঠান পরিচিতি" },
    items: {
      en: "History, institute details, students, teachers, committee, donors, staff",
      bn: "ইতিহাস, প্রতিষ্ঠানের তথ্য, শিক্ষার্থী, শিক্ষক, কমিটি, দাতা সদস্য, কর্মচারী",
    },
  },
  {
    title: { en: "Media and downloads", bn: "মিডিয়া ও ডাউনলোড" },
    items: { en: "Photo corner, video corner, download corner", bn: "ফটো কর্নার, ভিডিও কর্নার, ডাউনলোড কর্নার" },
  },
  {
    title: { en: "Academics", bn: "একাডেমিক" },
    items: {
      en: "Book list, dress code, seat info, syllabus, fees, payslip search",
      bn: "বইয়ের তালিকা, ড্রেস কোড, আসন তথ্য, সিলেবাস, ফি, পেস্লিপ অনুসন্ধান",
    },
  },
  {
    title: { en: "Attendance", bn: "উপস্থিতি" },
    items: {
      en: "Institute, section and student-wise attendance",
      bn: "প্রতিষ্ঠান, শাখা ও শিক্ষার্থীভিত্তিক উপস্থিতি",
    },
  },
  {
    title: { en: "Routines", bn: "রুটিন" },
    items: { en: "Class, exam and online class routines", bn: "ক্লাস, পরীক্ষা ও অনলাইন ক্লাসের রুটিন" },
  },
  {
    title: { en: "Results", bn: "ফলাফল" },
    items: {
      en: "Merit list, section-wise result, fail list, student-wise result",
      bn: "মেধাতালিকা, শাখাভিত্তিক ফলাফল, ফেল তালিকা, শিক্ষার্থীভিত্তিক ফলাফল",
    },
  },
  {
    title: { en: "Portals and contact", bn: "পোর্টাল ও যোগাযোগ" },
    items: {
      en: "Student and parent portal login, contact form",
      bn: "শিক্ষার্থী ও অভিভাবক পোর্টাল লগইন, যোগাযোগ ফর্ম",
    },
  },
];

export const improvements: Feature[] = [
  {
    title: { en: "Speed and mobile layout", bn: "গতি ও মোবাইল লেআউট" },
    text: {
      en: "Fast on budget phones, light and dark mode, loading skeletons instead of blank screens.",
      bn: "কম দামি ফোনেও দ্রুত, লাইট ও ডার্ক মোড, ফাঁকা স্ক্রিনের বদলে লোডিং স্কেলেটন।",
    },
    status: "built",
  },
  {
    title: { en: "Notice board", bn: "নোটিশ বোর্ড" },
    text: {
      en: "Urgent ticker, searchable archive, categories, print and PDF.",
      bn: "জরুরি নোটিশের টিকার, খোঁজার সুবিধাসহ আর্কাইভ, ক্যাটাগরি, প্রিন্ট ও পিডিএফ।",
    },
    status: "built",
  },
  {
    title: { en: "People lists", bn: "পরিচিতি তালিকা" },
    text: {
      en: "Filters for students, teachers, committee, donors and staff. Student contact details stay hidden from the public.",
      bn: "শিক্ষার্থী, শিক্ষক, কমিটি, দাতা ও কর্মচারীর তালিকায় ফিল্টার। শিক্ষার্থীর যোগাযোগের তথ্য জনসমক্ষে গোপন থাকে।",
    },
    status: "built",
  },
  {
    title: { en: "Academics hub", bn: "একাডেমিক হাব" },
    text: {
      en: "Book list, syllabus, dress code, seats and fees in one place, class by class.",
      bn: "বইয়ের তালিকা, সিলেবাস, ড্রেস কোড, আসন ও ফি—শ্রেণি অনুযায়ী এক জায়গায়।",
    },
    status: "built",
  },
  {
    title: { en: "Routines", bn: "রুটিন" },
    text: {
      en: "Filter by class, section and day. Today is highlighted. Print in one click.",
      bn: "শ্রেণি, শাখা ও বার অনুযায়ী ফিল্টার। আজকের ক্লাস হাইলাইট। এক ক্লিকে প্রিন্ট।",
    },
    status: "built",
  },
  {
    title: { en: "Results", bn: "ফলাফল" },
    text: {
      en: "One search for the marksheet with GPA and merit position, plus merit and fail lists.",
      bn: "এক সার্চেই মার্কশিট, জিপিএ ও মেধাক্রম; সাথে মেধা ও ফেল তালিকা।",
    },
    status: "built",
  },
  {
    title: { en: "Fee and payslip lookup", bn: "ফি ও পেস্লিপ অনুসন্ধান" },
    text: {
      en: "The fee structure is shown. Checking paid and due fees by student ID, with a printable receipt, is planned.",
      bn: "ফির কাঠামো দেখানো হয়েছে। শিক্ষার্থী আইডি দিয়ে পরিশোধিত ও বকেয়া ফি দেখা এবং রসিদ প্রিন্ট করার সুবিধা পরিকল্পিত।",
    },
    status: "partial",
  },
  {
    title: { en: "Attendance dashboard", bn: "উপস্থিতি ড্যাশবোর্ড" },
    text: {
      en: "Clear percentage cards with present, absent and late colours.",
      bn: "শতকরা হারের কার্ড, উপস্থিত, অনুপস্থিত ও দেরির রঙিন চিহ্নসহ।",
    },
    status: "planned",
  },
  {
    title: { en: "Photo and video gallery", bn: "ফটো ও ভিডিও গ্যালারি" },
    text: {
      en: "Event albums, fast thumbnails, full-screen viewer and YouTube videos.",
      bn: "অনুষ্ঠানভিত্তিক অ্যালবাম, দ্রুত থাম্বনেইল, ফুলস্ক্রিন ভিউয়ার ও ইউটিউব ভিডিও।",
    },
    status: "planned",
  },
  {
    title: { en: "Portal gateway", bn: "পোর্টাল গেটওয়ে" },
    text: {
      en: "A clear, separate sign-in for students, parents, teachers and office staff.",
      bn: "শিক্ষার্থী, অভিভাবক, শিক্ষক ও অফিস স্টাফের জন্য আলাদা ও স্পষ্ট সাইন-ইন।",
    },
    status: "planned",
  },
  {
    title: { en: "Contact and campus guide", bn: "যোগাযোগ ও ক্যাম্পাস গাইড" },
    text: {
      en: "Campus map, tap-to-call buttons, office hours and a confirmation after the form is sent.",
      bn: "ক্যাম্পাসের ম্যাপ, ট্যাপ করে কল, অফিস সময় এবং ফর্ম পাঠানোর পর নিশ্চিতকরণ।",
    },
    status: "planned",
  },
];

export const additions: Feature[] = [
  {
    title: { en: "Online admission", bn: "অনলাইন ভর্তি" },
    text: {
      en: "Step-by-step guide, live seat counter, and an online application or callback request.",
      bn: "ধাপে ধাপে নির্দেশিকা, লাইভ আসন সংখ্যা এবং অনলাইন আবেদন বা কলব্যাক অনুরোধ।",
    },
    status: "planned",
  },
  {
    title: { en: "English | বাংলা switch", bn: "ইংরেজি | বাংলা সুইচ" },
    text: { en: "One click changes the whole site.", bn: "এক ক্লিকেই পুরো সাইটের ভাষা বদলে যায়।" },
    status: "built",
  },
  {
    title: { en: "Leadership messages", bn: "নেতৃত্বের বাণী" },
    text: {
      en: "Messages from the Chairman and the Principal, with photos.",
      bn: "চেয়ারম্যান ও অধ্যক্ষের বাণী, ছবিসহ।",
    },
    status: "built",
  },
  {
    title: { en: "Academic calendar", bn: "একাডেমিক ক্যালেন্ডার" },
    text: {
      en: "Holidays, exam weeks, parent meetings and admission dates at a glance.",
      bn: "ছুটি, পরীক্ষার সপ্তাহ, অভিভাবক সভা ও ভর্তির তারিখ এক নজরে।",
    },
    status: "planned",
  },
  {
    title: { en: "Achievements", bn: "সাফল্য" },
    text: {
      en: "Board results, GPA-5 achievers, scholarships and competition wins.",
      bn: "বোর্ড ফলাফল, জিপিএ-৫ প্রাপ্ত, বৃত্তি ও প্রতিযোগিতার সাফল্য।",
    },
    status: "planned",
  },
  {
    title: { en: "Facilities and transport", bn: "সুযোগ-সুবিধা ও পরিবহন" },
    text: {
      en: "Labs, library, safety measures and bus routes.",
      bn: "ল্যাব, লাইব্রেরি, নিরাপত্তা ব্যবস্থা ও বাসের রুট।",
    },
    status: "planned",
  },
  {
    title: { en: "Office admin dashboard", bn: "অফিস অ্যাডমিন ড্যাশবোর্ড" },
    text: {
      en: "Office staff can post a notice or publish results in about two minutes.",
      bn: "অফিস স্টাফ প্রায় দুই মিনিটে নোটিশ বা ফলাফল প্রকাশ করতে পারবেন।",
    },
    status: "planned",
  },
];

export const journeys: { role: L; icon: "parent" | "student" | "teacher" | "admin"; steps: L[] }[] = [
  {
    role: { en: "Parent", bn: "অভিভাবক" },
    icon: "parent",
    steps: [
      { en: "Opens the site on a phone and switches to Bangla.", bn: "ফোনে সাইট খুলে বাংলা ভাষা বেছে নেন।" },
      {
        en: "Checks the academic calendar and the fees for the class.",
        bn: "একাডেমিক ক্যালেন্ডার ও শ্রেণির ফি দেখেন।",
      },
      {
        en: "Sees the open seats and sends an admission inquiry.",
        bn: "খালি আসন দেখে ভর্তির আবেদন বা জিজ্ঞাসা পাঠান।",
      },
      {
        en: "Gets a confirmation, so no call to the office is needed.",
        bn: "নিশ্চিতকরণ পান, অফিসে ফোন করতে হয় না।",
      },
    ],
  },
  {
    role: { en: "Student", bn: "শিক্ষার্থী" },
    icon: "student",
    steps: [
      { en: "Sees today's classes in the routine.", bn: "রুটিনে আজকের ক্লাস দেখে।" },
      { en: "Reads the latest exam notice.", bn: "পরীক্ষার সর্বশেষ নোটিশ পড়ে।" },
      { en: "Downloads the syllabus and book list.", bn: "সিলেবাস ও বইয়ের তালিকা ডাউনলোড করে।" },
      {
        en: "After the results, enters the roll number and prints the marksheet.",
        bn: "ফলাফলের পর রোল নম্বর দিয়ে মার্কশিট প্রিন্ট করে।",
      },
    ],
  },
  {
    role: { en: "Teacher", bn: "শিক্ষক" },
    icon: "teacher",
    steps: [
      { en: "Signs in through the teacher gateway.", bn: "শিক্ষক গেটওয়ে দিয়ে সাইন-ইন করেন।" },
      { en: "Checks their own routine and class lists.", bn: "নিজের রুটিন ও ক্লাসের তালিকা দেখেন।" },
      { en: "Views the attendance of a section.", bn: "কোনো শাখার উপস্থিতি দেখেন।" },
      { en: "Reads office circulars and notices.", bn: "অফিসের বিজ্ঞপ্তি ও নোটিশ পড়েন।" },
    ],
  },
  {
    role: { en: "Office staff", bn: "অফিস স্টাফ" },
    icon: "admin",
    steps: [
      { en: "Signs in to the admin panel.", bn: "অ্যাডমিন প্যানেলে সাইন-ইন করেন।" },
      { en: "Types a notice or uploads a PDF routine.", bn: "নোটিশ লেখেন বা পিডিএফ রুটিন আপলোড করেন।" },
      { en: "Marks it urgent if needed.", bn: "প্রয়োজনে জরুরি হিসেবে চিহ্নিত করেন।" },
      {
        en: "Publishes it. It appears on the site and the ticker at once.",
        bn: "প্রকাশ করলেই সাইট ও টিকারে সঙ্গে সঙ্গে দেখা যায়।",
      },
    ],
  },
];

export const schoolProvides: L[] = [
  { en: "Logo and photos of the school", bn: "স্কুলের লোগো ও ছবি" },
  {
    en: "Real lists of students, teachers, committee, donors and staff",
    bn: "শিক্ষার্থী, শিক্ষক, কমিটি, দাতা ও কর্মচারীর প্রকৃত তালিকা",
  },
  {
    en: "Seat capacity, fee amounts, book lists and syllabus for each class",
    bn: "প্রতিটি শ্রেণির আসন সংখ্যা, ফির পরিমাণ, বইয়ের তালিকা ও সিলেবাস",
  },
  { en: "Academic calendar, holidays and bus routes", bn: "একাডেমিক ক্যালেন্ডার, ছুটি ও বাসের রুট" },
  {
    en: "A decision on which student information may be public",
    bn: "শিক্ষার্থীর কোন তথ্য জনসমক্ষে থাকবে সে বিষয়ে সিদ্ধান্ত",
  },
  {
    en: "An approved English translation of the leadership messages",
    bn: "নেতৃত্বের বাণীর অনুমোদিত ইংরেজি অনুবাদ",
  },
];