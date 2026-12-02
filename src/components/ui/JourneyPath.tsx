import { motion } from "framer-motion";
import { PieChart } from "lucide-react";
import type { portfolioData } from "@/data/portfolio";

export function JourneyPath({ journey }: { journey: (typeof portfolioData.journey)[number][] }) {
  // Pre-defined coordinates for the exact looping layout. 
  // We have up to 8 slots available in this path.
  const pathCoordinates = [
    { x: 150, y: 450, color: '#F97316', textPos: 'bottom-full mb-6 -translate-x-1/2' }, // Text above node
    { x: 300, y: 650, color: '#EAB308', textPos: 'top-full mt-6 -translate-x-1/2' }, // Text below node
    { x: 600, y: 650, color: '#22C55E', textPos: 'left-full ml-8 -translate-y-1/2' },
    { x: 350, y: 250, color: '#14B8A6', textPos: 'left-full ml-8 -translate-y-1/2' },
    { x: 600, y: 150, color: '#38BDF8', textPos: 'left-full ml-8 -translate-y-1/2' },
    { x: 850, y: 250, color: '#3B82F6', textPos: 'left-full ml-8 -translate-y-1/2' },
    { x: 750, y: 600, color: '#A855F7', textPos: 'left-full ml-8 -translate-y-1/2' },
    { x: 1050, y: 450, color: '#EC4899', textPos: 'left-full ml-8 -translate-y-1/2' },
  ];

  // Sort journey by year ascending (smallest year first)
  const sortedJourney = [...journey].reverse();

  return (
    <div className="relative w-full overflow-x-auto overflow-y-hidden bg-transparent py-10 no-scrollbar">
      {/* Standard Header */}
      <div className="absolute top-12 left-0 w-full z-20 pointer-events-none">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4">
            <div className="w-8 h-[1px] bg-[#C6BCAF]" />
            <span className="text-[#C6BCAF] text-xs font-bold uppercase tracking-[0.3em]">
              Project Journey
            </span>
          </div>
        </div>
      </div>

      {/* Container with fixed aspect ratio to preserve the exact SVG coordinates */}
      <div className="relative min-w-[1200px] max-w-[1200px] h-[800px] mx-auto mt-12">
        
        {/* The Winding Path SVG */}
        <svg 
          viewBox="0 0 1200 800" 
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
        >
          {/* Subtle background glow for the line */}
          <path 
            d="
              M -2000 450
              L 150 450 
              C 225 450, 225 650, 300 650 
              C 450 650, 450 650, 600 650 
              C 800 650, 150 250, 350 250 
              C 450 250, 450 150, 600 150 
              C 700 150, 750 250, 850 250 
              C 1050 250, 550 600, 750 600 
              C 850 600, 950 450, 1050 450 
              L 3200 450
            "
            fill="none" 
            stroke="rgba(255, 255, 255, 0.05)" 
            strokeWidth="12" 
            strokeLinecap="round"
          />
          {/* Animated bright line */}
          <motion.path 
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 3, ease: "easeInOut" }}
            d="
              M -2000 450 
              L 150 450 
              C 225 450, 225 650, 300 650 
              C 450 650, 450 650, 600 650 
              C 800 650, 150 250, 350 250 
              C 450 250, 450 150, 600 150 
              C 700 150, 750 250, 850 250 
              C 1050 250, 550 600, 750 600 
              C 850 600, 950 450, 1050 450 
              L 3200 450
            "
            fill="none" 
            stroke="#FFFFFF" 
            strokeWidth="4" 
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0px 0px 10px rgba(255,255,255,0.5))" }}
          />
        </svg>

        {/* Nodes and Text mapped from actual data */}
        {sortedJourney.map((item, index) => {
          if (index >= pathCoordinates.length) return null; // Safety check
          
          const coords = pathCoordinates[index];
          const Icon = item.icon || PieChart;

          return (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.4 }}
              className="absolute z-10"
              style={{ left: coords.x, top: coords.y }}
            >
              {/* Node Dot */}
              <div className="relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2 group">
                {/* Glowing ring */}
                <div className="absolute w-12 h-12 rounded-full border border-white/10 bg-black/50 backdrop-blur-md transition-transform duration-300 group-hover:scale-125" />
                
                {/* Inner colorful dot */}
                <div 
                  className="relative w-4 h-4 rounded-full z-10 shadow-[0_0_15px_currentColor] transition-transform duration-300 group-hover:scale-110" 
                  style={{ backgroundColor: coords.color, color: coords.color }}
                />
              </div>

              {/* Text Content */}
              <div className={`absolute w-[260px] pointer-events-none ${coords.textPos}`}>
                <div className="flex items-start gap-4">
                  <div className="mt-1 shrink-0 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <Icon size={20} className="text-[#C6BCAF]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-[#C6BCAF] text-[10px] font-bold tracking-[0.2em] uppercase mb-2">
                      {item.year}
                    </div>
                    <h3 className="text-white font-display text-lg font-bold mb-2 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-white/50 text-xs leading-relaxed font-light hidden sm:block">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
