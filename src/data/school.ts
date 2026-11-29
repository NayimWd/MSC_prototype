import type { L } from "@/lib/i18n";

// EIIN, address and founding year come from the school's own website and logo.
// Phone was supplied by Nayim as the school's contact number. Email is still to be confirmed.
export const school = {
  eiin: "139418",
  established: 2016,
  // Public address of the live site. Used for link previews (WhatsApp, Facebook, LinkedIn).
  siteUrl: "https://imscbogra.vercel.app",
  // Tagline shown on the link-preview image. Needs the school's approval.
  tagline: {
    en: "Knowledge. Character. Success.",
    bn: "জ্ঞান, নৈতিকতা, সাফল্য",
  } satisfies L,
  phone: "01713659380",
  email: "imscbogra@gmail.com",
  address: {
    en: "Staff Quarter Road, Malotinagar, Bogura",
    bn: "স্টাফ কোয়ার্টার রোড, মালতিনগর, বগুড়া",
  } satisfies L,
};

// Privacy switch for the prototype. When true, student guardian phone/address
// are masked for public visitors. Final policy to be agreed with the school.
export const privacy = {
  maskStudentContact: true,
};
