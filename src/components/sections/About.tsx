"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show:   {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.12 } },
};

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView   = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-32 relative bg-transparent overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-stretch min-h-[600px] lg:min-h-[750px]">
          
          {/* ── Left Side (Typography & Content) ─────────────────── */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="flex-1 flex pt-12 lg:pt-32 z-20"
          >
            {/* Vertical Sidebar */}
            <div className="flex flex-col items-center mr-8 lg:mr-16">
              <motion.div 
                variants={fadeUp} 
                className="text-6xl lg:text-8xl font-serif text-[#776A61] mb-6 select-none opacity-80"
              >
                01
              </motion.div>
              <motion.div variants={fadeUp} className="w-[1px] h-20 lg:h-32 bg-[#776A61] mb-8 opacity-60" />
              <motion.div 
                variants={fadeUp} 
                className="text-[#776A61] uppercase tracking-[0.4em] text-[0.65rem] font-bold opacity-80"
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
              >
                Introduce
              </motion.div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col flex-1 max-w-md lg:max-w-xl mt-2 lg:mt-6">
              <motion.h2
                variants={fadeUp}
                className="font-display text-6xl lg:text-[7rem] font-bold tracking-tight text-[#E7E3DA] mb-6 leading-none"
              >
                Hello
              </motion.h2>
              
              <motion.div variants={fadeUp} className="w-12 h-[2px] bg-[#E7E3DA] mb-10 opacity-80" />
              
              <motion.div variants={fadeUp} className="space-y-6 text-[#C6BCAF] text-sm lg:text-base leading-relaxed tracking-wide">
                <p>
                  My name is {portfolioData.personal.name}. {portfolioData.personal.bio}
                </p>
                <p>
                  {portfolioData.about.journey}
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* ── Right Side (Image) ──────────────────────── */}
          <motion.div
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={isInView ? { opacity: 1, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 relative mt-16 lg:mt-0 min-h-[450px] lg:min-h-full pointer-events-none z-10"
          >
            {/* Image container anchored to bottom right */}
            <div className="absolute inset-x-0 bottom-0 top-0 lg:-right-10 lg:w-[120%] lg:h-[110%] lg:-bottom-10">
              <Image
                src="/assets/Buladaco__John_Vincent_P.__TGA_9327-removebg-preview.png"
                alt="John Vincent P. Buladaco"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain object-bottom lg:object-right-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
