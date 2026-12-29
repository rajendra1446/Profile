import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { ThemeController } from "@/components/ThemeController";
import { CursorFollower } from "@/components/CursorFollower";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rajendra Chauhan — Full-Stack MERN & Next.js Developer",
  description:
    "Portfolio of Rajendra Chauhan — Full-Stack Developer specializing in Next.js, React.js, Node.js, Express.js, and MongoDB. Currently pursuing B.Tech in CSE (Data Science) at G.C.R.G. Group of Institutions, Lucknow.",
  keywords: [
    "Rajendra Chauhan",
    "MERN Stack Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Full Stack Developer Lucknow",
    "G.C.R.G. Group of Institutions",
    "SchoolExl",
  ],
  openGraph: {
    title: "Rajendra Chauhan — Full-Stack MERN & Next.js Developer",
    description:
      "Production web applications with Next.js, Node.js, and MongoDB. View projects, experience, and live resume.",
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
      data-theme="dark"
      data-accent="amber"
      suppressHydrationWarning
      className={`${jakarta.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[var(--accent-soft)] selection:text-[var(--text)]">
        <CursorFollower />
        <ThemeController />
        {children}
      </body>
    </html>
  );
}

