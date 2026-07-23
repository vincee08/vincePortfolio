"use client";

import { motion, useTime, useTransform } from "framer-motion";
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

const getFallbackIcon = (tech: string) => {
  if (tech === "REST APIs") return Server;
  if (tech === "IoT Sensors") return Cpu;
  return null;
};

const RADIUS_1 = 120;
const RADIUS_2 = 220;
const RADIUS_3 = 320;

const allTechs = [
  ...portfolioData.techStack.frontend,
  ...portfolioData.techStack.backend,
  ...portfolioData.techStack.database,
  ...portfolioData.techStack.tools
];

const abstractEllipses = [
  { rx: RADIUS_3, ry: RADIUS_1, angle: 0 },
  { rx: RADIUS_3, ry: RADIUS_1, angle: 60 },
  { rx: RADIUS_3, ry: RADIUS_1, angle: 120 },
];

const TechNode = ({ 
  tech, 
  delay,
  orbit,
  ellipse,
  index,
  totalOnEllipse
}: { 
  tech: string; 
  delay: number;
  orbit: number;
  ellipse: { rx: number; ry: number; angle: number };
  index: number;
  totalOnEllipse: number;
}) => {
  const logoUrl = getTechLogo(tech);
  const FallbackIcon = getFallbackIcon(tech);
  
  const orbitColors = {
    1: "border-blue-500/50 bg-blue-500/10",
    2: "border-purple-500/50 bg-purple-500/10",
    3: "border-orange-500/50 bg-orange-500/10",
  };
  
  const bgColor = orbitColors[orbit as keyof typeof orbitColors] || "border-gray-500/50 bg-gray-500/10";

  const time = useTime();
  
  // Uniform duration so they stay synchronized and never overlap on the same line
  const duration = 30000; 
  
  // Space nodes perfectly evenly along the ellipse
  const offset = (index / totalOnEllipse) * Math.PI * 2; 

  const t = useTransform(time, (t) => ((t % duration) / duration) * Math.PI * 2 + offset);

  const x = useTransform(t, (val) => {
    const X = ellipse.rx * Math.cos(val);
    const Y = ellipse.ry * Math.sin(val);
    const a = (ellipse.angle * Math.PI) / 180;
    return X * Math.cos(a) - Y * Math.sin(a);
  });
  
  const y = useTransform(t, (val) => {
    const X = ellipse.rx * Math.cos(val);
    const Y = ellipse.ry * Math.sin(val);
    const a = (ellipse.angle * Math.PI) / 180;
    return X * Math.sin(a) + Y * Math.cos(a);
  });

  return (
    <motion.div
      className="absolute z-20"
      style={{
        left: "50%",
        top: "50%",
        x,
        y,
      }}
      suppressHydrationWarning
    >
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay, type: "spring", stiffness: 100, damping: 15 }}
        whileHover={{ scale: 1.15 }}
        className={`absolute -left-7 -top-7 md:-left-8 md:-top-8 w-14 h-14 md:w-16 md:h-16 rounded-full border-2 ${bgColor} backdrop-blur-md flex items-center justify-center cursor-pointer shadow-[0_0_15px_rgba(0,0,0,0.5)] group`}
      >
        {logoUrl ? (
          <img 
            src={logoUrl} 
            alt={tech} 
            className={`w-8 h-8 md:w-10 md:h-10 object-contain transition-all duration-200 ${
              tech === "Express" || tech === "Next.js" || tech === "Framer Motion"
                ? "invert brightness-[2]" 
                : ""
            }`}
          />
        ) : FallbackIcon ? (
          <FallbackIcon size={24} className="text-white" />
        ) : (
          <span className="text-xs text-white font-bold">{tech.slice(0,3)}</span>
        )}
        
        {/* Tooltip */}
        <div className="absolute -bottom-8 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          {tech}
        </div>
      </motion.div>
    </motion.div>
  );
};

export function OrbitalTechStack() {
  return (
    <div className="relative w-full h-[400px] md:h-[750px] flex items-center justify-center overflow-hidden">
      {/* Scaler for responsive sizing */}
      <div className="relative w-[750px] h-[750px] scale-[0.5] md:scale-[0.85] lg:scale-100 origin-center">
        
        {/* Orbits - Abstract Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "center" }}
            fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="4,6"
          >
            {/* Clean Atomic Ellipses */}
            {[0, 60, 120].map((angle) => (
              <motion.ellipse
                key={`ellipse-clean-${angle}`}
                cx="375" cy="375" rx={RADIUS_3} ry={RADIUS_1}
                transform={`rotate(${angle} 375 375)`}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeInOut", delay: angle / 120 }}
              />
            ))}

            {/* Inner Abstract Connections */}
            {[0, 60, 120].map((angle) => (
              <motion.circle
                key={`circle-inner-${angle}`}
                cx="375" cy={375 - RADIUS_1/2} r={RADIUS_1}
                stroke="rgba(255,255,255,0.04)"
                transform={`rotate(${angle} 375 375)`}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeInOut", delay: 2 }}
              />
            ))}
          </motion.g>
        </svg>

        {/* Center Node */}
        <motion.div
          className="absolute top-1/2 left-1/2 -ml-20 -mt-20 w-40 h-40 rounded-full flex items-center justify-center z-10"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
        >
          <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-xl animate-pulse" />
          <h2 className="relative font-display text-2xl md:text-3xl font-bold tracking-tighter text-white text-center drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
            Tech<br />Stack
          </h2>
        </motion.div>



        {/* All Tech Nodes on Abstract Lines */}
        <motion.div
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        >
          {allTechs.map((tech, i) => {
            const ellipseIndex = i % 3;
            const ellipse = abstractEllipses[ellipseIndex];
            const nodeIndexOnEllipse = Math.floor(i / 3);
            
            return (
              <TechNode 
                key={tech} 
                tech={tech} 
                delay={0.4 + i * 0.1} 
                orbit={ellipseIndex + 1} 
                ellipse={ellipse}
                index={nodeIndexOnEllipse}
                totalOnEllipse={6}
              />
            );
          })}
        </motion.div>

        {/* Decorative Floating Dots */}
        {[...Array(8)].map((_, i) => {
          // Use deterministic pseudo-random values based on index to prevent hydration errors
          const pseudoRandomX = Math.sin(i * 13.5) * 0.5;
          const pseudoRandomY = Math.cos(i * 13.5) * 0.5;
          const pseudoRandomDelay = Math.abs(Math.sin(i * 42)) * 2;
          const pseudoRandomDuration = 3 + Math.abs(Math.cos(i * 42)) * 2;

          return (
            <motion.div
              key={`dot-${i}`}
              className="absolute w-2 h-2 md:w-3 md:h-3 rounded-full bg-pink-500 blur-[1px]"
              style={{
                left: `calc(50% + ${pseudoRandomX * 600}px)`,
                top: `calc(50% + ${pseudoRandomY * 600}px)`,
                backgroundColor: ["#EC4899", "#8B5CF6", "#3B82F6", "#F59E0B"][i % 4],
              }}
              animate={{
                y: ["-10px", "10px", "-10px"],
                x: ["-10px", "10px", "-10px"],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: pseudoRandomDuration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: pseudoRandomDelay,
              }}
            />
          );
        })}

      </div>
    </div>
  );
}
