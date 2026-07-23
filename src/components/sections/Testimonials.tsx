"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView   = useInView(sectionRef, { once: true, margin: "-80px" });

  const testimonials = portfolioData.testimonials;
  // Duplicate testimonials to create a seamless infinite marquee loop
  const marqueeItems = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-32 relative bg-transparent overflow-hidden"
    >
      {/* Ambient glow */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.03, 0.07, 0.03] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] bg-white rounded-full blur-[160px] pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10 mb-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <div className="section-label mx-auto mb-6">Testimonials</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter text-white mb-4">
            Client <span className="text-gradient-mono">Stories</span>
          </h2>
          <p className="text-[#C6BCAF] text-sm md:text-base max-w-xl mx-auto">
            Hear from the partners and clients I&apos;ve engineered systems for.
          </p>
        </motion.div>
      </div>

      {/* Infinite Horizontal Marquee */}
      <div className="relative w-full overflow-hidden py-4 pointer-events-none">
        {/* Side fades to blend out edge elements */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        <div className="flex w-max pointer-events-auto hover:[animation-play-state:paused]">
          <motion.div
            className="flex gap-6 pr-6"
            animate={{ x: ["0%", "-33.333%"] }}
            transition={{
              ease: "linear",
              duration: 35,
              repeat: Infinity,
            }}
          >
            {marqueeItems.map((item, index) => (
              <div
                key={`${item.name}-${index}`}
                className="w-[300px] md:w-[400px] flex-shrink-0 group relative glass-card p-6 md:p-8 rounded-2xl border border-white/5 hover:border-white/15 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="relative z-10 flex flex-col justify-between h-full w-full">
                  <div>
                  <div className="flex justify-between items-start mb-6">
                    {/* Stars */}
                    <div className="flex gap-1">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} size={14} className="text-white fill-white" />
                      ))}
                    </div>
                    {/* Quote mark icon */}
                    <Quote size={20} className="text-white/20" />
                  </div>

                  <p className="text-white/80 text-sm leading-relaxed italic mb-8">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* User Bio */}
                <div className="flex items-center gap-3.5 border-t border-white/5 pt-5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center text-white font-bold text-xs">
                    {item.initials}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-white text-xs md:text-sm">
                      {item.name}
                    </h4>
                    <p className="text-[0.62rem] uppercase tracking-[0.1em] text-[#C6BCAF] mt-0.5">
                      {item.role} @ <span className="text-white font-semibold">{item.company}</span>
                    </p>
                  </div>
                </div>
                </div> {/* Close relative z-10 wrapper */}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
