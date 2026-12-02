import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";
import "./redesign.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Vince Buladaco — Full-Stack Developer & Solutions Architect",
  description: "Senior Full-Stack Developer specializing in high-performance web applications, AI integration, and IoT systems. Building intelligent digital solutions from Davao City, Philippines.",
  keywords: ["Full-Stack Developer", "React", "Next.js", "AI Solutions", "IoT Systems", "Philippines Developer"],
  authors: [{ name: "Vince Buladaco" }],
  openGraph: {
    title: "Vince Buladaco — Full-Stack Developer & Solutions Architect",
    description: "Senior Full-Stack Developer specializing in React, Next.js, AI Solutions, and IoT Systems.",
    siteName: "Vince Buladaco Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Vince Buladaco — Full-Stack Developer",
    description: "Senior Full-Stack Developer specializing in React, Next.js, AI Solutions, and IoT Systems.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.variable}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
