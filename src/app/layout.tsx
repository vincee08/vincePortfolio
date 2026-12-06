import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { portfolioData } from "@/data/portfolio";
import { pageMetadata } from "@/lib/metadata";
import "./globals.css";
import "./redesign.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const { personal } = portfolioData;

export const metadata: Metadata = {
  metadataBase: new URL(personal.siteUrl),
  ...pageMetadata(
    personal.name + " | " + personal.title,
    "Vince Buladaco is a full-stack developer and IT instructor in Davao City. Explore selected work, case studies, and web development services.",
    "/",
  ),
  authors: [{ name: personal.name }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.variable}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar name={personal.name} />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
