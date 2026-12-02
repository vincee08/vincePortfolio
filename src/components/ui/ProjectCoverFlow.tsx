"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { portfolioData } from "@/data/portfolio";

type Project = (typeof portfolioData.projects)[number];

export function ProjectCoverFlow({ projects, onSelectProject }: { projects: Project[], onSelectProject: (p: Project) => void }) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Constants for spacing
  const SPACING = 60; // gap between stacked items
  const OFFSET = 340; // offset of the stacks from the center item

  return (
    <div className="relative w-full h-[450px] md:h-[600px] flex items-center justify-center overflow-hidden py-10" style={{ perspective: 1200 }}>
      {projects.map((project, index) => {
        const isActive = index === activeIndex;
        const distance = index - activeIndex;
        const isLeft = distance < 0;
        const isRight = distance > 0;
        
        let rotateY = 0;
        let x = 0;
        let z = 0;
        let scale = 1;
        let opacity = 1;
        let zIndex = 100 - Math.abs(distance);

        if (isActive) {
          rotateY = 0;
          x = 0;
          z = 100;
          scale = 1.1;
        } else if (isLeft) {
          rotateY = 45; // Angle left items
          x = distance * SPACING - OFFSET;
          z = -Math.abs(distance) * 80;
          scale = 0.9;
        } else if (isRight) {
          rotateY = -45; // Angle right items
          x = distance * SPACING + OFFSET;
          z = -Math.abs(distance) * 80;
          scale = 0.9;
        }

        // Fade out items too far away
        if (Math.abs(distance) > 5) {
          opacity = 0;
          zIndex = -1;
        }

        return (
          <motion.div
            key={project.id}
            className="absolute top-1/2 left-1/2 w-[320px] h-[200px] md:w-[700px] md:h-[420px] rounded-2xl cursor-pointer"
            style={{ 
              originX: 0.5, 
              originY: 0.5,
              x: "-50%",
              y: "-50%"
            }}
            initial={false}
            animate={{
              rotateY,
              x: `calc(-50% + ${x}px)`,
              z,
              scale,
              opacity,
              zIndex
            }}
            transition={{ type: "spring", stiffness: 250, damping: 30 }}
            onClick={() => {
              if (isActive) {
                onSelectProject(project);
              } else {
                setActiveIndex(index);
              }
            }}
          >
            {/* Inner content (Card) */}
            <div className={`relative w-full h-full rounded-2xl overflow-hidden border transition-all duration-500 ${isActive ? 'border-white/20 shadow-[0_0_40px_rgba(255,255,255,0.1)]' : 'border-white/5 shadow-xl'}`}>
              <div className="absolute inset-0 bg-[#111]" />
              
              {/* Image */}
              <img 
                src={project.image} 
                alt={project.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              
              {/* Overlay for non-active items */}
              {!isActive && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity duration-300" />
              )}
              
              {/* Content overlay for active item */}
              <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col justify-end h-full">
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-2 shadow-black drop-shadow-lg">{project.title}</h3>
                  <p className="text-[#C6BCAF] text-xs md:text-sm line-clamp-2 mb-4 drop-shadow-md">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag: string) => (
                      <span key={tag} className="text-[10px] md:text-xs font-mono px-2 py-1 bg-white/20 backdrop-blur-md rounded text-white border border-white/10">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="text-[10px] md:text-xs font-mono px-2 py-1 bg-white/20 backdrop-blur-md rounded text-white border border-white/10">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="text-xs text-white/70 italic font-mono animate-pulse">
                    [Click to open details]
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* Navigation Indicators & Buttons */}
      <div className="absolute bottom-4 w-full flex flex-col items-center gap-4 z-50">
        {/* Progress dots */}
        <div className="flex gap-2">
          {projects.map((_, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-full cursor-pointer transition-all duration-300 ${activeIndex === idx ? 'w-6 bg-white' : 'w-1.5 bg-white/30 hover:bg-white/50'}`}
            />
          ))}
        </div>
        
        {/* Next/Prev buttons */}
        <div className="flex gap-4">
          <button 
            onClick={() => setActiveIndex(Math.max(0, activeIndex - 1))}
            disabled={activeIndex === 0}
            className="w-10 h-10 rounded-full border border-white/20 bg-black/50 flex items-center justify-center text-white backdrop-blur-sm disabled:opacity-20 transition-all hover:bg-white/10 hover:scale-110 active:scale-95"
          >
            &larr;
          </button>
          <button 
            onClick={() => setActiveIndex(Math.min(projects.length - 1, activeIndex + 1))}
            disabled={activeIndex === projects.length - 1}
            className="w-10 h-10 rounded-full border border-white/20 bg-black/50 flex items-center justify-center text-white backdrop-blur-sm disabled:opacity-20 transition-all hover:bg-white/10 hover:scale-110 active:scale-95"
          >
            &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
