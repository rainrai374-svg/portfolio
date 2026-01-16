import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Portfolio | Professional SEO Specialist",
    template: "%s | Portfolio",
  },
  description: "Personal portfolio showcasing seo specialist, blog posts, and professional experience.",
  keywords: ["portfolio", "seo specialist", "blog", "projects", "content writer", "social media manager"],
  authors: [{ name: "Barsha Rai" }],
  creator: "Barsha Rai",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
    title: "Portfolio | Professional SEO Specialist",
    description: "Personal portfolio showcasing seo specialist, blog posts, and professional experience.",
    siteName: "Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | Professional SEO Specialist",
    description: "Personal portfolio showcasing seo specialist, blog posts, and professional experience.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
