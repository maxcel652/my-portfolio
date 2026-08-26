import type { Metadata, Viewport } from "next";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mukem Maxcel Mbawei | Full-Stack Mobile & Web Developer (3+ Years Experience)",
  description:
    "Full-Stack Mobile & Web Developer with 3+ years experience in React Native, Next.js, Python, MySQL, and cloud apps. Co-Founder at KASH and Founding Lead at Traitz Academy.",
  keywords: [
    "Full-Stack Developer",
    "React Native Developer",
    "React Developer",
    "Next.js Developer",
    "Web Developer Cameroon",
    "Mukem Maxcel Mbawei",
    "KASH Co-Founder",
    "Software Engineer",
  ],
  authors: [{ name: "Mukem Maxcel Mbawei" }],
  openGraph: {
    title: "Mukem Maxcel Mbawei | Full-Stack Mobile & Web Developer",
    description:
      "Full-Stack Mobile & Web Developer with 3+ years experience architecting scalable cross-platform solutions.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mukem Maxcel Mbawei | Full-Stack Mobile & Web Developer",
    description:
      "Full-Stack Mobile & Web Developer with 3+ years experience architecting scalable cross-platform solutions.",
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
