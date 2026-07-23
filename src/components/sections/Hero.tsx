"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { useRef } from "react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY     = useTransform(scrollYProgress, [0, 1], ["0%",  "18%"]);
  const textY   = useTransform(scrollYProgress, [0, 1], ["0%",  "10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1,   0   ]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden pt-16 pb-8 md:pt-24 md:pb-12"
    >
      {/* ── Dynamic Background ──────────────────────────────── */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#201C19]" />
        
        {/* Angular starburst rays */}
        <div 
          className="absolute inset-0 opacity-60" 
          style={{
            background: 'conic-gradient(from 15deg at 50% 50%, #201C19 0deg 40deg, #2a1b14 40deg 85deg, #201C19 85deg 150deg, #2a1b14 150deg 215deg, #201C19 215deg 290deg, #2a1b14 290deg 360deg)'
          }} 
        />
        
        {/* Radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_30%,#201C19_100%)]" />

        {/* Top & bottom fades */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#201C19] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#201C19] to-transparent" />
        
        {/* Subtle dot-grid overlay */}
        <div className="absolute inset-0 grid-overlay opacity-30" />
      </motion.div>

      {/* ── Cutout & Typography Composition ─────────────────── */}
      <div className="relative w-full max-w-6xl mx-auto h-[40vh] min-h-[280px] md:min-h-[350px] lg:min-h-[400px] flex items-center justify-center z-10 mt-2 md:mt-4">
        
        {/* Back Text: vince */}
        <motion.div 
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-1/2 -translate-x-[75%] md:-translate-x-[85%] lg:-translate-x-[100%] top-[10%] md:top-[15%] z-0"
        >
          <h1 
            className="text-[clamp(6rem,18vw,16rem)] text-[#C39173] leading-none tracking-tight opacity-95 select-none"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            vince
          </h1>
        </motion.div>

        {/* Center Cutout Image */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full h-full max-w-[220px] sm:max-w-[280px] md:max-w-[380px] mx-auto flex items-end justify-center pointer-events-none"
        >
          <div className="relative w-full h-[110%] md:h-[120%]">
            <Image
              src="/assets/Buladaco__John_Vincent_P._CRB_1680-removebg-preview.png"
              alt="Vince Buladaco"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain object-bottom drop-shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
            />
          </div>
        </motion.div>

        {/* Front Text: Buladaco */}
        <motion.div 
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-1/2 -translate-x-[15%] lg:-translate-x-[5%] bottom-[5%] md:bottom-[10%] z-20"
        >
          <h1 
            className="text-[clamp(4rem,12vw,11rem)] text-[#776A61] leading-none tracking-tight drop-shadow-2xl select-none"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Buladaco
          </h1>
        </motion.div>
      </div>

      {/* ── Content (Headline, Subheading, Buttons, Stats) ─────────────── */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-30 flex flex-col items-center text-center px-6 max-w-4xl mx-auto mt-2"
      >
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0   }}
          transition={{ duration: 0.85, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-[#E7E3DA] leading-tight mb-2 md:mb-4"
        >
          Full-Stack{" "}
          <span className="text-gradient-mono">Web Developer</span>
        </motion.h2>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0  }}
          transition={{ duration: 0.7, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-[#C6BCAF] text-sm md:text-base lg:text-lg leading-relaxed max-w-2xl mb-6 md:mb-8"
        >
          {portfolioData.personal.subtitle} Specializing in AI, IoT, and
          Scalable Web Systems built for performance and real-world impact.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1,  y: 0  }}
          transition={{ duration: 0.7, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-8 md:mb-10"
        >
          <motion.a
            href="#projects"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="relative overflow-hidden px-8 py-3.5 rounded-full font-semibold text-sm tracking-wider uppercase bg-[#E7E3DA] text-[#201C19] border border-[#E7E3DA] flex items-center gap-2.5 transition-all duration-300 hover:bg-transparent hover:text-[#E7E3DA] hover:border-[#E7E3DA]/40 shadow-[0_8px_30px_rgba(231,227,218,0.12)] group"
          >
            <span>View My Work</span>
            <ArrowRight
              size={15}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-3.5 rounded-full font-semibold text-sm tracking-wider uppercase text-[#E7E3DA] border border-[#E7E3DA]/20 bg-white/5 backdrop-blur-md flex items-center gap-2.5 transition-all duration-300 hover:bg-[#E7E3DA]/10 hover:border-[#E7E3DA]/40 shadow-[0_8px_30px_rgba(32,28,25,0.2)]"
          >
            <span>Let&apos;s Talk</span>
          </motion.a>
        </motion.div>


      </motion.div>
    </section>
  );
}
