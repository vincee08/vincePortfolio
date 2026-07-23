"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Cpu, Server } from "lucide-react";
import { OrbitalTechStack } from "@/components/ui/OrbitalTechStack";

const fadeUp = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show:   {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.055, delayChildren: 0.05 } },
};

// Map tech name to Devicon URL paths
const getTechLogo = (tech: string) => {
  const map: Record<string, string> = {
    "React": "react/react-original.svg",
    "Next.js": "nextjs/nextjs-original.svg",
    "Tailwind CSS": "tailwindcss/tailwindcss-original.svg",
    "Framer Motion": "framermotion/framermotion-original.svg",
    "TypeScript": "typescript/typescript-original.svg",
    "Node.js": "nodejs/nodejs-original.svg",
    "PHP": "php/php-original.svg",
    "Express": "express/express-original.svg",
    "Python": "python/python-original.svg",
    "MySQL": "mysql/mysql-original.svg",
    "PostgreSQL": "postgresql/postgresql-original.svg",
    "MongoDB": "mongodb/mongodb-original.svg",
    "Git": "git/git-original.svg",
    "Docker": "docker/docker-original.svg",
    "AWS": "amazonwebservices/amazonwebservices-original-wordmark.svg",
    "Linux": "linux/linux-original.svg",
  };

  if (map[tech]) {
    return `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${map[tech]}`;
  }
  return null;
};

// Fallback Lucide icons for concepts
const getFallbackIcon = (tech: string) => {
  if (tech === "REST APIs") return Server;
  if (tech === "IoT Sensors") return Cpu;
  return null;
};

export function TechStack() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView   = useInView(sectionRef, { once: true, margin: "-60px" });

  return (
    <section
      ref={sectionRef}
      className="py-12 -mt-20 relative bg-transparent"
    >
      <div className="container mx-auto px-6">


        <div className="w-full flex justify-center">
          <OrbitalTechStack />
        </div>
      </div>
    </section>
  );
}
