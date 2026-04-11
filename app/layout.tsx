import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Your Name | Frontend Developer",
  description:
    "Frontend Developer specialising in React, Next.js, and UI/UX design. Building beautiful, performant web experiences that drive results.",
  keywords: [
    "frontend developer",
    "React developer",
    "Next.js",
    "UI/UX",
    "web developer",
    "portfolio",
  ],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Your Name | Frontend Developer",
    description:
      "Frontend Developer specialising in React, Next.js, and UI/UX design.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Name | Frontend Developer",
    description:
      "Frontend Developer specialising in React, Next.js, and UI/UX design.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#030014",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
