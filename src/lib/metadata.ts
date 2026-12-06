import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";

const name = portfolioData.personal.name;
const defaultImage = { url: "/assets/aquacare.jpg", alt: "The AquaCare water-quality monitoring device" };

export function pageMetadata(title: string, description: string, path: string, image: typeof defaultImage | null = defaultImage): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      siteName: name,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}
