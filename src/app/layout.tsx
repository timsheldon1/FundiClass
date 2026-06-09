import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  icons: { icon: [] },
  title: "FundiClass — Jifunze Skills, Earn Real Money",
  description:
    "Kenya's offline-first vocational learning platform. Practical skills in solar installation, phone repair, agribusiness, and more — paid via M-Pesa. Watch anywhere, even without data.",
  keywords: [
    "vocational training Kenya",
    "Jua Kali skills",
    "M-Pesa learning",
    "offline learning Kenya",
    "solar installation training",
    "phone repair course Kenya",
    "NITA certification",
  ],
  openGraph: {
    title: "FundiClass — Jifunze Skills, Earn Real Money",
    description:
      "Practical vocational skills for Kenya's Jua Kali sector. Pay via M-Pesa. Watch offline.",
    url: "https://fundiclass.co.ke",
    siteName: "FundiClass",
    locale: "en_KE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0f0f0f]">
        {children}
      </body>
    </html>
  );
}
