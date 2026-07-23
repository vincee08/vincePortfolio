import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { CustomCursor } from "@/components/ui/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Space Grotesk via Google Fonts (for display headings)
const spaceGrotesk = Inter({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vince Buladaco — Full-Stack Developer & Solutions Architect",
  description:
    "Senior Full-Stack Developer specializing in high-performance web applications, AI integration, and IoT systems. Building intelligent digital solutions from Davao City, Philippines.",
  keywords: [
    "Full-Stack Developer",
    "React",
    "Next.js",
    "AI Solutions",
    "IoT Systems",
    "Philippines Developer",
  ],
  authors: [{ name: "Vince Buladaco" }],
  openGraph: {
    title: "Vince Buladaco — Full-Stack Developer & Solutions Architect",
    description:
      "Senior Full-Stack Developer specializing in React, Next.js, AI Solutions, and IoT Systems.",
    url: "https://vincebuladaco.dev",
    siteName: "Vince Buladaco Portfolio",
    images: [
      {
        url: "https://vincebuladaco.dev/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vince Buladaco — Full-Stack Developer",
    description:
      "Senior Full-Stack Developer specializing in React, Next.js, AI Solutions, and IoT Systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-black text-white antialiased`}>
        <CustomCursor />
        <LoadingScreen />
        {children}
      </body>
    </html>
  );
}
