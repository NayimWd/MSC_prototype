export type Lang = "en" | "bn";
export type L = { en: string; bn: string };

export const LANG_COOKIE = "lang";

export const dict = {
  en: {
    schoolName: "Independent Model School & College",
    city: "Bogura",
    nav: {
      home: "Home",
      notices: "Notices",
      results: "Results",
      routines: "Routines",
      academics: "Academics",
      people: "People",
      teachers: "Teachers",
      students: "Students",
      leadership: "Leadership",
      search: "Search",
    },
    common: {
      viewAll: "View all",
      readMore: "Read more",
      search: "Search",
      searchPlaceholder: "Search…",
      all: "All",
      print: "Print / Save PDF",
      back: "Back",
      noResults: "Nothing found",
      noResultsHint: "Try a different keyword or clear the filters.",
      clear: "Clear filters",
      sampleData: "Prototype with sample data",
      class: "Class",
      section: "Section",
      shift: "Shift",
      roll: "Roll",
      department: "Department",
      subject: "Subject",
      today: "Today",
      pinned: "Pinned",
      urgent: "Urgent",
      loading: "Loading…",
    },
  },
  bn: {
    schoolName: "ইনডিপেনডেন্ট মডেল স্কুল এ্যান্ড কলেজ",
    city: "বগুড়া",
    nav: {
      home: "হোম",
      notices: "নোটিশ",
      results: "ফলাফল",
      routines: "রুটিন",
      academics: "একাডেমিক",
      people: "পরিচিতি",
      teachers: "শিক্ষক",
      students: "শিক্ষার্থী",
      leadership: "বাণী",
      search: "অনুসন্ধান",
    },
    common: {
      viewAll: "সব দেখুন",
      readMore: "বিস্তারিত",
      search: "অনুসন্ধান",
      searchPlaceholder: "অনুসন্ধান করুন…",
      all: "সব",
      print: "প্রিন্ট / পিডিএফ",
      back: "ফিরে যান",
      noResults: "কিছু পাওয়া যায়নি",
      noResultsHint: "অন্য শব্দ দিয়ে খুঁজুন অথবা ফিল্টার সরিয়ে দিন।",
      clear: "ফিল্টার মুছুন",
      sampleData: "নমুনা তথ্যসহ প্রোটোটাইপ",
      class: "শ্রেণি",
      section: "শাখা",
      shift: "শিফট",
      roll: "রোল",
      department: "বিভাগ",
      subject: "বিষয়",
      today: "আজ",
      pinned: "গুরুত্বপূর্ণ",
      urgent: "জরুরি",
      loading: "লোড হচ্ছে…",
    },
  },
} as const;

export function pick(v: L, lang: Lang) {
  return v[lang];
}
