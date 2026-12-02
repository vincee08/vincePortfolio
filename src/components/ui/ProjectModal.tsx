"use client";

import { motion } from "framer-motion";
import { X, ExternalLink, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

interface ProjectModalProps {
  project: {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    image: string;
    tags: string[];
    highlights: string[];
    liveUrl: string;
    githubUrl: string;
  };
  onClose: () => void;
}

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

const subscribe = () => () => {};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  useEffect(() => {
    
    // Lock body scroll when modal opens
    document.body.style.overflow = "hidden";
    
    // Handle Escape key
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    
    // Cleanup on close
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 md:p-8">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/90 backdrop-blur-xl cursor-pointer"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 32 }}
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        exit={{    opacity: 0, scale: 0.93, y: 32  }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-5xl w-full max-h-[85vh] md:h-[600px] rounded-3xl bg-[#1D1D1D] border border-white/8 shadow-[0_32px_80px_rgba(32, 28, 25,0.8)] z-10 grid grid-cols-1 md:grid-cols-2 overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-black/40 border border-white/10 hover:bg-black/60 text-white transition-colors cursor-pointer z-30"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Left Side — Information */}
        <div className="p-8 md:p-10 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-full order-last md:order-first">
          <div>
            {/* Header */}
            <div className="mb-6">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight">{project.title}</h3>
              <p className="text-[#C6BCAF] text-xs font-semibold uppercase tracking-wider mt-1.5">{project.subtitle}</p>
            </div>

            {/* Description */}
            <p className="text-[#C6BCAF] text-sm leading-relaxed mb-6">{project.description}</p>

            {/* Highlights */}
            <div className="mb-6">
              <h4 className="text-[0.62rem] font-bold text-white uppercase tracking-[0.2em] mb-3">
                Key Features
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-[#C6BCAF] leading-relaxed">
                    <CheckCircle2
                      size={14}
                      className="text-white flex-shrink-0 mt-0.5 opacity-70"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="mb-6">
              <h4 className="text-[0.62rem] font-bold text-white uppercase tracking-[0.2em] mb-3">
                Technologies
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-white/5 border border-white/8 rounded-lg text-[0.68rem] font-semibold text-[#C6BCAF] uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-5 border-t border-white/5 mt-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-white text-black rounded-xl font-bold hover:bg-[#C39173] transition-colors shadow-sm text-xs cursor-pointer"
            >
              <ExternalLink size={13} />
              <span>Live Demo</span>
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-transparent border border-white/20 text-white rounded-xl font-semibold hover:bg-white/6 transition-colors text-xs cursor-pointer"
            >
              <GithubIcon size={13} />
              <span>Source Code</span>
            </a>
          </div>
        </div>

        {/* Right Side — Image */}
        <div className="relative w-full h-48 sm:h-64 md:h-full min-h-[200px] md:min-h-0 overflow-hidden bg-black border-b md:border-b-0 md:border-l border-white/8 order-first md:order-last">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 600px"
            className="object-cover"
            priority
          />
        </div>
      </motion.div>
    </div>,
    document.body
  );
}
