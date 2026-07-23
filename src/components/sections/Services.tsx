"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  show:   {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView   = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-32 relative bg-transparent overflow-hidden"
    >
      {/* Ambient glow top-right */}
      <motion.div
        animate={{ opacity: [0.05, 0.12, 0.05] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-white rounded-full blur-[180px] pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20 max-w-3xl mx-auto"
        >
          <div className="section-label mx-auto mb-6">Services</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter text-white mb-5">
            Areas of{" "}
            <span className="text-gradient-mono">Expertise</span>
          </h2>
          <p className="text-[#C6BCAF] text-lg leading-relaxed">
            Delivering end-to-end solutions that solve real business problems.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {portfolioData.services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="group relative glass-card-solid p-8 rounded-3xl border border-white/[0.06] hover:border-white/[0.14] transition-all duration-300 cursor-default overflow-hidden"
              >
                {/* Hover inner glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Icon */}
                <div className="relative w-14 h-14 bg-white/6 border border-white/10 group-hover:bg-white group-hover:border-white text-white group-hover:text-black rounded-2xl flex items-center justify-center mb-7 transition-all duration-300">
                  <Icon size={26} />
                </div>

                {/* Number */}
                <span className="absolute top-7 right-8 text-[0.65rem] font-bold tracking-[0.2em] text-white/15 uppercase">
                  0{portfolioData.services.indexOf(service) + 1}
                </span>

                <h3 className="font-display text-2xl font-bold text-white mb-4 group-hover:text-gradient-mono transition-all duration-300">
                  {service.title}
                </h3>
                <p className="text-[#C6BCAF] leading-relaxed text-[0.95rem]">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
