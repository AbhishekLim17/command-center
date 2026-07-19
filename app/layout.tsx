import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title: "Abhishek Limbachiya — Founder & AI Engineer",
  description:
    "I build production-grade AI systems that solve real business problems. Independent AI & IT consulting for SMBs, startups, and educational institutions.",
  keywords: [
    "AI Engineer",
    "Founder",
    "RAG",
    "LLM",
    "Next.js",
    "FastAPI",
    "Abhishek Limbachiya",
  ],
  authors: [{ name: "Abhishek Limbachiya" }],
  openGraph: {
    title: "Abhishek Limbachiya — Founder & AI Engineer",
    description:
      "I build production-grade AI systems that solve real business problems.",
    type: "website",
    locale: "en_US",
    siteName: "Abhishek Limbachiya Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhishek Limbachiya — Founder & AI Engineer",
    description:
      "I build production-grade AI systems that solve real business problems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#0a0c12",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@300;400;500&family=Space+Grotesk:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ScrollProgress />
        <Cursor />
        <SmoothScroll>
          <Nav />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
