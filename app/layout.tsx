import type { Metadata, Viewport } from "next";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mukem Maxcel Mbawei | Web Developer",
  description:
    "Web Developer specialising in modern applications. Building beautiful, performant web experiences that drive results.",
  keywords: [
    "frontend developer",
    "React developer",
    "Next.js",
    "UI/UX",
    "web developer",
    "portfolio",
  ],
  authors: [{ name: "Mukem Maxcel Mbawei" }],
  openGraph: {
    title: "Mukem Maxcel Mbawei | Web Developer",
    description:
      "Web Developer specialising in modern applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mukem Maxcel Mbawei | Web Developer",
    description:
      "Web Developer specialising in modern applications.",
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
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
