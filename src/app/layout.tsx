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
  title: {
    default: "Alex Morgan — Creative Developer",
    template: "%s — Alex Morgan",
  },
  description:
    "Independent creative developer and product designer creating thoughtful digital experiences for ambitious teams.",
  keywords: [
    "creative developer",
    "product designer",
    "web developer",
    "portfolio",
    "Next.js",
  ],
  authors: [{ name: "Alex Morgan" }],
  openGraph: {
    title: "Alex Morgan — Creative Developer",
    description:
      "Thoughtful digital products that feel simple, fast, and unmistakably human.",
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
