"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

// Sub-component to render the specific charts based on index
function CardContent({ service, index }: { service: (typeof portfolioData.services)[number]; index: number }) {
  return (
    <>
      <div className="relative z-10">
        <p className="text-[#E0D8C8] text-[9px] uppercase font-bold tracking-widest mb-2 leading-relaxed drop-shadow-md">
          {service.title}
        </p>
        <h3 className="text-white font-black text-2xl tracking-tighter leading-none drop-shadow-lg">
          {index === 0 && "$34 021"}
          {index === 1 && "99.9%"}
          {index === 2 && "4.8GHz"}
          {index === 3 && "12ms"}
        </h3>
      </div>

      <div className="flex-1 w-full mt-4 relative">
        {index === 0 && (
          // Bar Chart
          <div className="absolute inset-0 flex items-end gap-2 justify-center pb-2">
            <div className="w-8 bg-[#93E492] rounded-t-md h-[30%]" />
            <div className="w-8 bg-[#93E492] rounded-t-md h-[60%]" />
            <div className="w-8 bg-[#93E492] rounded-t-md h-[45%]" />
            <div className="w-8 bg-[#34D399] rounded-t-md h-[90%] shadow-[0_0_15px_rgba(52,211,153,0.5)]" />
          </div>
        )}
        
        {index === 1 && (
          // Line Chart
          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 200 100" className="w-full h-full overflow-visible">
              {/* Grid lines */}
              <line x1="0" y1="25" x2="200" y2="25" stroke="#333333" strokeWidth="1" />
              <line x1="0" y1="50" x2="200" y2="50" stroke="#333333" strokeWidth="1" />
              <line x1="0" y1="75" x2="200" y2="75" stroke="#333333" strokeWidth="1" />
              {/* Pink Line */}
              <path d="M 0 80 Q 40 100, 50 60 T 100 70 T 150 40 T 200 10" fill="none" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
        )}

        {index === 2 && (
          // Pie/Donut Chart & Stats
          <div className="absolute inset-0 flex items-center justify-center gap-6">
            <div className="relative w-16 h-16 rounded-full border-8 border-[#3B82F6] border-t-[#EAB308] border-r-[#22C55E]" />
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#3B82F6]"/> <div className="w-8 h-1 bg-[#333333] rounded-full"/></div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#EAB308]"/> <div className="w-6 h-1 bg-[#333333] rounded-full"/></div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#22C55E]"/> <div className="w-10 h-1 bg-[#333333] rounded-full"/></div>
            </div>
          </div>
        )}

        {index === 3 && (
          // Horizontal Area / Radar Placeholder
          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible opacity-50">
              <polygon points="50,10 90,40 70,90 30,90 10,40" fill="#A855F7" opacity="0.2" stroke="#A855F7" strokeWidth="2" />
              <polygon points="50,30 70,50 60,80 40,80 30,50" fill="#A855F7" opacity="0.4" stroke="#A855F7" strokeWidth="2" />
            </svg>
          </div>
        )}
      </div>
    </>
  );
}

export function ExpertiseCarousel() {
  const services = portfolioData.services;
  // Duplicate services to create a dense cylinder of 10 cards
  const cards = [...services, ...services, ...services].slice(0, 10);
  
  const radius = 400; // Distance from center to card

  return (
    <div 
      className="relative w-full h-[450px] md:h-[550px] flex items-center justify-center overflow-hidden"
      style={{ perspective: "1500px" }}
    >
      <div 
        className="relative flex items-center justify-center"
        style={{ 
          transformStyle: "preserve-3d",
          transform: "rotateZ(6deg) rotateX(-10deg)" 
        }}
      >
        <motion.div 
          className="relative w-[240px] h-[180px]"
          style={{ transformStyle: "preserve-3d" }}
          animate={{ rotateY: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          {cards.map((service, i) => {
            const angle = i * 36; // 360 / 10
            return (
              <div 
                key={i}
                className="absolute inset-0 bg-[#151515] rounded-3xl p-6 flex flex-col shadow-[0_10px_30px_rgba(0,0,0,0.3)] border border-white/10"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  // We want to see the back of the cards too, so we don't hide backface
                  backfaceVisibility: "visible"
                }}
              >
                <CardContent service={service} index={i % 4} />
              </div>
            )
          })}
        </motion.div>
      </div>
      
      {/* Decorative center glow to enhance 3D feel */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-white/10 blur-[100px] rounded-full pointer-events-none" />
    </div>
  );
}
