import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import "./globals.css";
import { getLang } from "@/lib/lang-server";
import { dict } from "@/lib/i18n";
import { LanguageProvider } from "@/components/providers/language-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { DeveloperCard } from "@/components/layout/developer-card";
import { NoticeTicker } from "@/components/layout/notice-ticker";

export const metadata: Metadata = {
  title: {
    default: "Independent Model School & College, Bogura",
    template: "%s · Independent Model School & College",
  },
  description: "Official website prototype — notices, results, routines, teachers and students.",
};

// Runs before paint so the saved theme never flashes the wrong colors.
const themeScript = `
try {
  let s = localStorage.getItem('theme');
  //  let d = s ? s === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches; 
  let d = s === 'dark';
  if (d) document.documentElement.classList.add('dark');
} catch (e) {}
`;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const lang = await getLang();

  return (
    <html lang={lang} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <LanguageProvider lang={lang}>
          <Suspense fallback={null}>
            <NoticeTicker />
          </Suspense>
          <Navbar />
          <main className="flex-1">{children}</main>
          <DeveloperCard />
          <Footer />
        </LanguageProvider>
        <span className="sr-only">{dict[lang].schoolName}</span>
      </body>
    </html>
  );
}
