"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import type { portfolioData } from "@/data/portfolio";

type Project = (typeof portfolioData.projects)[number];

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function ProjectSlider({ projects }: { projects: Project[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <div className="relative w-full min-h-[700px] md:min-h-screen flex items-center overflow-hidden bg-transparent py-20">
      
      {/* Dynamic Blurred Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={activeProject.image}
            alt="background"
            fill
            className="object-cover blur-3xl scale-125 saturate-150"
            priority
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark overlays for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/30 z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90 z-0" />
      <div className="absolute inset-0 bg-black/40 z-0" /> {/* Extra darkening */}

      {/* Top Left Label */}
      <div className="absolute top-12 left-0 w-full z-20 pointer-events-none">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4">
            <div className="w-8 h-[1px] bg-[#C39173]" />
            <span className="text-[#C6BCAF] text-xs font-bold uppercase tracking-[0.3em]">Featured Systems</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10 w-full flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-12">
        
        {/* Left Side: Info & Pagination */}
        <div className="w-full lg:w-1/2 flex items-stretch gap-8 md:gap-12">
          
          {/* Vertical Pagination Dots */}
          <div className="hidden md:flex flex-col items-center justify-center gap-6 py-8 relative w-8 flex-shrink-0">
            {/* Connecting line */}
            <div className="absolute top-8 bottom-8 w-[1px] bg-white/10 left-1/2 -translate-x-1/2" />
            
            {projects.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className="relative z-10 p-2 flex items-center justify-center group outline-none"
              >
                <div 
                  className={`rounded-full transition-all duration-500 ${activeIndex === idx ? 'w-3 h-3 bg-white shadow-[0_0_15px_rgba(255,255,255,1)]' : 'w-1.5 h-1.5 bg-white/30 group-hover:bg-white/70'}`}
                />
              </button>
            ))}
          </div>

          {/* Text Content */}
          <div className="flex flex-col justify-center py-8 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tighter mb-2 drop-shadow-xl leading-tight">
                    {activeProject.title}
                  </h2>
                  <p className="text-[#C6BCAF] text-xs font-semibold uppercase tracking-wider mb-6">
                    {activeProject.subtitle}
                  </p>
                  
                  <p className="text-white/80 text-sm md:text-base leading-relaxed line-clamp-6 font-light mb-6">
                    {activeProject.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {activeProject.tags.map((tag: string) => (
                      <span key={tag} className="px-3 py-1.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-lg text-xs font-semibold text-[#C6BCAF] uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-[#C39173] hover:text-white transition-colors shadow-lg text-sm"
                  >
                    <ExternalLink size={16} />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-transparent border border-white/20 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors text-sm"
                  >
                    <GithubIcon size={16} />
                    <span>Source Code</span>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Carousel (Landscape Rectangles) */}
        <div className="w-full lg:w-1/2 relative h-[300px] md:h-[450px]">
          <div className="absolute inset-0 flex items-center pl-0 md:pl-4">
            {projects.map((project, index) => {
              // Calculate relative distance for infinite wrapping queue
              let distance = index - activeIndex;
              if (distance < 0) distance += projects.length;

              // Only show the active and the next 2-3 items to prevent clipping/overflow
              const isVisible = distance >= 0 && distance < 4;
              
              if (!isVisible) return null;

              // Styling based on distance (Landscape orientation)
              // distance 0: x=0, scale=1
              // distance 1: x=340, scale=0.85
              // distance 2: x=490, scale=0.75
              let x = distance === 0 ? 0 : 280 + (distance * 130);
              
              // On mobile, reduce the X spacing significantly
              if (typeof window !== 'undefined' && window.innerWidth < 768) {
                x = distance === 0 ? 0 : 120 + (distance * 80);
              }

              const scale = distance === 0 ? 1 : 0.85 - (distance * 0.1);
              const zIndex = 50 - distance;
              const opacity = distance === 0 ? 1 : 1 - (distance * 0.2);

              return (
                <motion.div
                  key={project.id}
                  className="absolute left-0 w-[280px] h-[180px] md:w-[480px] md:h-[300px] rounded-3xl overflow-hidden cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10"
                  style={{ originX: 0, originY: 0.5 }}
                  initial={false}
                  animate={{
                    x,
                    scale,
                    zIndex,
                    opacity
                  }}
                  transition={{ type: "spring", stiffness: 200, damping: 25 }}
                  onClick={() => {
                    if (distance !== 0) {
                      setActiveIndex(index);
                    }
                  }}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                  {/* Overlay */}
                  <div className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${distance === 0 ? 'opacity-0' : 'opacity-40'}`} />
                  
                  {/* Dark gradient at bottom of cards for title readability */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-300 ${distance === 0 ? 'opacity-0' : 'opacity-100'}`} />
                  
                  {distance !== 0 && (
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-white font-bold text-lg md:text-xl mb-1 truncate drop-shadow-md">{project.title}</h3>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Navigation Arrows */}
          <div className="absolute -bottom-10 md:bottom-0 left-0 md:left-4 flex gap-4 z-50">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
        
      </div>
    </div>
  );
}
