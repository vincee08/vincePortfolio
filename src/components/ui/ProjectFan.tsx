"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Waves, Focus, Coffee, Activity, Code2, Cpu } from "lucide-react";
import type { portfolioData } from "@/data/portfolio";

type Project = (typeof portfolioData.projects)[number];

const getCardTheme = (id: string) => {
  switch (id) {
    case 'aquacare': return { color: 'rgb(59, 130, 246)', icon: Waves }; // Blue
    case 'facial-attendance': return { color: 'rgb(236, 72, 153)', icon: Focus }; // Pink
    case 'coffee-pos': return { color: 'rgb(245, 158, 11)', icon: Coffee }; // Amber/Orange
    case 'hospital-management': return { color: 'rgb(16, 185, 129)', icon: Activity }; // Emerald
    case 'kwentong-interaktibo': return { color: 'rgb(139, 92, 246)', icon: Code2 }; // Purple
    default: return { color: 'rgb(148, 163, 184)', icon: Cpu };
  }
}

export function ProjectFan({ projects, onSelectProject }: { projects: Project[], onSelectProject: (p: Project) => void }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative w-full h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden py-10">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-white/[0.03] blur-[100px] rounded-full pointer-events-none" />

      {projects.map((project, index) => {
        const isActive = index === activeIndex;
        const distance = index - activeIndex;
        const theme = getCardTheme(project.id);
        const Icon = theme.icon;
        
        // Fanning Math
        const rotateZ = distance * 12; // Rotate each card by 12 degrees multiplied by its distance from center
        const x = distance * 90; // Spread them horizontally
        let y = Math.abs(distance) * 20; // Arch them downwards
        let scale = 1 - Math.abs(distance) * 0.05; // Slightly scale down outer cards
        let zIndex = 100 - Math.abs(distance);
        let opacity = 1;

        if (Math.abs(distance) > 4) {
          opacity = 0;
          zIndex = -1;
        }

        // Adjust for active state slightly popping up
        if (isActive) {
          y -= 20;
          scale = 1.05;
        }

        return (
          <motion.div
            key={project.id}
            className="absolute top-1/2 left-1/2 w-[280px] h-[400px] md:w-[360px] md:h-[500px] rounded-3xl cursor-pointer"
            style={{ 
              originX: 0.5, 
              originY: 1, // Pivot from the bottom center for a natural fan effect
              x: "-50%",
              y: "-50%"
            }}
            initial={false}
            animate={{
              rotateZ,
              x: `calc(-50% + ${x}px)`,
              y: `calc(-50% + ${y}px)`,
              scale,
              opacity,
              zIndex
            }}
            transition={{ type: "spring", stiffness: 250, damping: 25 }}
            onClick={() => {
              if (isActive) {
                onSelectProject(project);
              } else {
                setActiveIndex(index);
              }
            }}
          >
            {/* Card Body - Dark Glassmorphism */}
            <div className={`relative w-full h-full rounded-3xl overflow-hidden bg-[#0d0d0d] border transition-all duration-500 ${isActive ? 'border-white/20 shadow-[0_30px_60px_rgba(0,0,0,0.8)]' : 'border-white/10 shadow-xl'}`}>
              
              {/* Top Edge Glow */}
              <div 
                className="absolute top-0 left-0 w-full h-[2px] transition-all duration-500" 
                style={{ 
                  background: `linear-gradient(90deg, transparent, ${theme.color}, transparent)`,
                  boxShadow: `0 0 30px 2px ${theme.color}`,
                  opacity: isActive ? 1 : 0.5
                }} 
              />
              
              {/* Center Glowing Icon */}
              <div className={`absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 ${isActive ? 'scale-110' : 'scale-90 opacity-70'}`}>
                <Icon 
                  size={90} 
                  color={theme.color} 
                  strokeWidth={1.5}
                  style={{ filter: `drop-shadow(0 0 25px ${theme.color})` }}
                />
              </div>

              {/* Text at Bottom */}
              <div className={`absolute bottom-0 left-0 w-full p-8 flex flex-col gap-2 transition-all duration-500 bg-gradient-to-t from-black via-black/80 to-transparent ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-50'}`}>
                <h3 className="font-display text-2xl font-bold text-white tracking-tight">{project.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed line-clamp-3">{project.description}</p>
                <div className="text-[10px] text-white/40 italic font-mono mt-2 animate-pulse">
                  [Click to open details]
                </div>
              </div>
              
              {/* Dimming overlay for non-active cards */}
              {!isActive && (
                <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px] transition-opacity duration-300" />
              )}
            </div>
          </motion.div>
        );
      })}

      {/* Navigation Indicators */}
      <div className="absolute bottom-4 w-full flex flex-col items-center gap-4 z-50">
        <div className="flex gap-2">
          {projects.map((_, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-full cursor-pointer transition-all duration-300 ${activeIndex === idx ? 'w-8 bg-white' : 'w-2 bg-white/30 hover:bg-white/50'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
