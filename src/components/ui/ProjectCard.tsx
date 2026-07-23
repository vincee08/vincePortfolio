"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    subtitle: string;
    image: string;
    tags: string[];
  };
  onClick: () => void;
  index: number;
}

export function ProjectCard({ project, onClick, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative glass-card p-5 rounded-2xl border border-white/5 hover:border-white/15 transition-all duration-300 flex flex-col h-full overflow-hidden cursor-pointer"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Image */}
      <div className="relative w-full aspect-video overflow-hidden bg-white/5 rounded-xl border border-white/5">
        {/* Base overlay */}
        <div className="absolute inset-0 img-reveal-overlay z-10 opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Cinematic reveal on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 z-[5] transition-colors duration-500" />

        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
          style={{ transform: "scale(1)", transition: "transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)" }}
        />

        {/* View Details overlay */}
        <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-2 px-5 py-2.5 bg-white text-black rounded-full text-xs font-bold uppercase tracking-wider shadow-xl">
            <span>View Details</span>
            <ArrowRight size={14} />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-5 flex flex-col flex-1">
        <h3 className="font-display text-lg font-bold text-white mb-1 group-hover:text-[#C39173] transition-colors">
          {project.title}
        </h3>
        <p className="text-[#C6BCAF] text-xs font-medium mb-4 tracking-wide">
          {project.subtitle}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/8 text-[0.65rem] font-medium text-[#C6BCAF] uppercase tracking-wider"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/8 text-[0.65rem] font-medium text-[#C6BCAF]">
              +{project.tags.length - 3}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
