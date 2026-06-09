import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "YESHHSITE DEVELOPMENT | Web Development Company in Attur, Salem, Tamil Nadu",
    template: "%s | YESHHSITE DEVELOPMENT",
  },
  description: "YESHHSITE DEVELOPMENT is the premier full-stack web development agency in Attur, Salem, Tamil Nadu. We build high-speed, SEO-optimized Next.js and React applications for local and global startups.",
  keywords: [
    "YESHHSITE DEVELOPMENT",
    "Web Development Company in Salem",
    "Web Design Attur",
    "Website Developers Salem",
    "Best Web Agency in Tamil Nadu",
    "Mukeshwaran Salem",
    "Yeshhwin Salem",
    "Next.js Developer India",
    "Full-Stack Web Developers Salem",
    "SaaS Application Development Salem",
    "Attur Tamil Nadu Website Design",
  ],
  authors: [{ name: "Mukeshwaran" }, { name: "Yeshhwin" }],
  creator: "YESHHSITE DEVELOPMENT",
  publisher: "YESHHSITE DEVELOPMENT",
  metadataBase: new URL("https://yeshhsite-development.vercel.app"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "https://yeshhsite-development.vercel.app",
      "en-IN": "https://yeshhsite-development.vercel.app",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google633975c870558f4d",
  },
  openGraph: {
    title: "YESHHSITE DEVELOPMENT | Web Development Company in Attur, Salem, Tamil Nadu",
    description: "Leading web agency in Salem, Tamil Nadu specializing in Next.js, React, and high-performance custom SaaS solutions.",
    url: "https://yeshhsite-development.vercel.app",
    siteName: "YESHHSITE DEVELOPMENT",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "YESHHSITE DEVELOPMENT official company logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "YESHHSITE DEVELOPMENT | Web Development Company in Attur, Salem, Tamil Nadu",
    description: "Leading web agency in Salem, Tamil Nadu specializing in Next.js, React, and high-performance custom SaaS solutions.",
    images: ["/logo.png"],
    creator: "@yeshhsite_dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased min-h-screen bg-[#020617] text-slate-100`}>
        {children}
      </body>
    </html>
  );
}
