import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Anees Ur Rehman — Full Stack Software Engineer",
    template: "%s — Anees Ur Rehman",
  },
  description:
    "Portfolio of Anees Ur Rehman, a Full Stack Engineer building scalable SaaS, web, mobile, and cloud-native applications.",
  keywords: [
    "full stack engineer",
    "Next.js developer",
    "React Native developer",
    "Node.js developer",
    "NestJS developer",
    "portfolio",
    "Anees Ur Rehman",
  ],
  authors: [{ name: "Anees Ur Rehman" }],
  openGraph: {
    title: "Anees Ur Rehman — Full Stack Software Engineer",
    description:
      "Five years of experience building scalable SaaS, web, mobile, and cloud-native products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
