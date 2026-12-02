"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { portfolioData } from "@/data/portfolio";

export function JourneyWheel({ journey }: { journey: (typeof portfolioData.journey)[number][] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % journey.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + journey.length) % journey.length);
  };

  return (
    <div className="relative w-full h-[700px] md:h-[800px] overflow-hidden bg-[#111111]">
      
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] to-black z-0" />

      {/* Rotating Top Arch Wheel */}
      <div className="absolute left-1/2 -translate-x-1/2 w-[1600px] md:w-[2200px] h-[1600px] md:h-[2200px] bg-[#1a1a1a] rounded-full top-[-1100px] md:top-[-1500px] z-20 shadow-[0_30px_80px_rgba(0,0,0,0.9)] border-b border-white/5 pointer-events-none">
        
        {/* The rotating container */}
        <motion.div 
          className="w-full h-full relative origin-center"
          animate={{ rotate: activeIndex * -(360 / journey.length) }}
          transition={{ duration: 1, type: "spring", bounce: 0.2 }}
        >
          {journey.map((item, index) => {
            const angle = index * (360 / journey.length);
            // Hide opacity if it's not the active one to prevent visual clutter at the top of the circle if it ever shows
            const isActive = index === activeIndex;
            return (
              <div 
                key={item.year}
                className="absolute inset-0 flex flex-col justify-end items-center pb-12 md:pb-16 pointer-events-auto"
                style={{ transform: `rotate(${angle}deg)` }}
              >
                <div 
                  className={`max-w-4xl text-center px-6 transition-opacity duration-1000 ${isActive ? 'opacity-100' : 'opacity-0'}`}
                >
                  <h2 className="font-display text-4xl md:text-5xl lg:text-5xl font-bold text-white tracking-widest uppercase mb-6 drop-shadow-xl leading-snug">
                    {item.title}
                  </h2>
                  
                  <div className="flex items-center justify-center gap-4 mb-6">
                    <div className="w-12 md:w-16 h-[1px] bg-white/20" />
                    <p className="text-[#C6BCAF] text-xs md:text-sm font-semibold uppercase tracking-[0.4em]">
                      {item.year}
                    </p>
                    <div className="w-12 md:w-16 h-[1px] bg-white/20" />
                  </div>

                  <p className="text-white/60 text-sm md:text-base leading-relaxed mb-8 max-w-2xl mx-auto hidden md:block font-light">
                    {item.description}
                  </p>

                  <button className="border border-white/30 text-white px-8 md:px-10 py-3 md:py-4 rounded-none text-xs font-bold tracking-[0.3em] uppercase hover:bg-white hover:text-black transition-all duration-300">
                    View Journey
                  </button>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Side Navigation Buttons */}
      <div className="absolute inset-y-0 left-0 flex items-center px-6 md:px-12 z-30 pointer-events-none">
        <button
          onClick={handlePrev}
          className="pointer-events-auto flex items-center gap-2 text-white/40 hover:text-white transition-colors duration-300 font-bold uppercase tracking-[0.3em] text-xs md:text-sm"
        >
          <span className="hidden md:inline">Prev</span>
        </button>
      </div>

      <div className="absolute inset-y-0 right-0 flex items-center px-6 md:px-12 z-30 pointer-events-none">
        <button
          onClick={handleNext}
          className="pointer-events-auto flex items-center gap-2 text-white/40 hover:text-white transition-colors duration-300 font-bold uppercase tracking-[0.3em] text-xs md:text-sm"
        >
          <span className="hidden md:inline">Next</span>
        </button>
      </div>

    </div>
  );
}
