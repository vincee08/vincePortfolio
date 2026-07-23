"use client";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Cpu, Server } from "lucide-react";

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

const layerColors = [
  "bg-[#201C19]", // tools (bottom)
  "bg-[#2E2925]", // database
  "bg-[#3D3631]", // backend
  "bg-[#4F4640]", // frontend (top)
];

export function IsometricStack() {
  // Reversing so frontend is on top (index 3), tools is bottom (index 0)
  const categories = Object.entries(portfolioData.techStack).reverse(); 

  return (
    <div 
      className="relative w-full h-[550px] md:h-[700px] flex items-center justify-center overflow-visible"
      style={{ perspective: "1500px" }}
    >
      <motion.div 
        className="relative w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] md:w-[450px] md:h-[450px]"
        style={{ transformStyle: "preserve-3d" }}
        initial={{ rotateX: 60, rotateZ: -45, y: 50, opacity: 0 }}
        whileInView={{ rotateX: 60, rotateZ: -45, y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {categories.map(([category, skills], index) => {
          const zOffset = index * 80;
          const color = layerColors[index];

          return (
            <motion.div
              key={category}
              className={`absolute inset-0 rounded-[2rem] md:rounded-[3rem] ${color} border border-[#C6BCAF]/20 flex flex-col justify-between p-6 md:p-10 cursor-pointer shadow-[0_0_50px_rgba(0,0,0,0.6)]`}
              style={{
                transform: `translateZ(${zOffset}px)`,
                transformStyle: "preserve-3d",
              }}
              initial={{ translateZ: 0, opacity: 0 }}
              whileInView={{ translateZ: zOffset, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 + 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ translateZ: zOffset + 30, transition: { duration: 0.4, ease: "easeOut" } }}
            >
              <h3 
                className="text-[#C6BCAF] font-bold text-sm md:text-xl uppercase tracking-[0.2em] drop-shadow-md select-none"
                style={{ transform: "translateZ(30px)" }}
              >
                {category}
              </h3>
              
              <div 
                className="flex flex-wrap gap-2 md:gap-3"
                style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}
              >
                {skills.map((skill) => {
                  const logoUrl = getTechLogo(skill);
                  const FallbackIcon = getFallbackIcon(skill);

                  return (
                    <motion.div
                      key={skill}
                      whileHover={{ z: 20, scale: 1.05 }}
                      className="glass-card px-3 py-2 md:px-4 md:py-2.5 rounded-xl text-xs md:text-sm text-[#E7E3DA] hover:text-white cursor-default transition-all duration-200 border border-[#C6BCAF]/20 bg-[#201C19]/50 backdrop-blur-md flex items-center gap-2 shadow-lg"
                    >
                      {logoUrl ? (
                        <img 
                          src={logoUrl} 
                          alt={`${skill} logo`} 
                          className={`w-4 h-4 md:w-5 md:h-5 object-contain transition-all duration-200 ${
                            skill === "Express" || skill === "Next.js" || skill === "Framer Motion"
                              ? "invert brightness-[2.5]" 
                              : "brightness-95 hover:brightness-110"
                          }`}
                        />
                      ) : FallbackIcon ? (
                        <FallbackIcon size={16} className="text-white/80" />
                      ) : null}
                      <span className="font-medium whitespace-nowrap">{skill}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
