"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { CertificateCarousel } from "../ui/CertificateCarousel";

export function Certifications() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView   = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="py-32 relative bg-transparent overflow-hidden"
    >
      {/* Decorative orbs */}
      <div className="absolute top-1/3 right-8 w-64 h-64 bg-white/[0.025] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-8 w-64 h-64 bg-white/[0.025] rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 w-full max-w-[100vw] overflow-hidden sm:overflow-visible">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 max-w-3xl mx-auto"
        >
          <div className="section-label mx-auto mb-6">Credentials</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter text-white mb-5">
            Professional{" "}
            <span className="text-gradient-mono">Credibility</span>
          </h2>
          <p className="text-[#C6BCAF] text-lg leading-relaxed">
            Continuous learning and official recognitions that validate my
            expertise. Explore my extended portfolio of credentials below.
          </p>
        </motion.div>

        {/* 3D Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          <CertificateCarousel certificates={portfolioData.certifications} />
        </motion.div>
      </div>
    </section>
  );
}
