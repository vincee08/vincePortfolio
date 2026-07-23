"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  image: string;
}

export function CertificateCarousel({ certificates }: { certificates: Certificate[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [enlargedCert, setEnlargedCert] = useState<Certificate | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setEnlargedCert(null);
      }
    };

    if (enlargedCert) {
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [enlargedCert]);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % certificates.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
  };

  return (
    <>
      <div className="relative w-full max-w-7xl mx-auto py-10 px-4 flex flex-col items-center justify-center">
        
        {/* Carousel Container */}
        <div className="relative w-full h-[550px] flex items-center justify-center [perspective:1200px]">
          {certificates.map((cert, index) => {
            let offset = index - activeIndex;
            
            // Handle wrap-around for infinite carousel effect
            if (offset < -Math.floor(certificates.length / 2)) {
              offset += certificates.length;
            }
            if (offset > Math.floor(certificates.length / 2)) {
              offset -= certificates.length;
            }

            const absOffset = Math.abs(offset);
            const sign = Math.sign(offset);
            const isActive = absOffset === 0;

            return (
              <motion.div
                key={cert.id}
                className={`absolute w-[280px] sm:w-[380px] md:w-[480px] ${isActive ? 'cursor-zoom-in' : 'cursor-pointer'}`}
                initial={false}
                animate={{
                  x: offset === 0 ? "0%" : `${sign * (105 + (absOffset - 1) * 85)}%`,
                  rotateY: offset === 0 ? 0 : sign * -35,
                  scale: offset === 0 ? 1 : 1 - absOffset * 0.15,
                  z: offset === 0 ? 0 : -absOffset * 120,
                  opacity: absOffset > 2 ? 0 : 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 280,
                  damping: 30,
                  mass: 1,
                }}
                style={{
                  zIndex: certificates.length - absOffset,
                  pointerEvents: absOffset > 2 ? "none" : "auto",
                }}
                onClick={() => {
                  if (!isActive) {
                    if (sign < 0) prevSlide();
                    else nextSlide();
                  } else {
                    setEnlargedCert(cert);
                  }
                }}
                onPointerDown={(e) => {
                  // Fallback for some browsers where onClick fails on 3D elements
                  if (!isActive) {
                    e.preventDefault();
                  }
                }}
              >
                {/* Card / Image wrapper */}
                <div 
                  className={`relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 ${isActive ? 'ring-1 ring-white/20 shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]' : ''}`}
                >
                  <div className="absolute inset-0 bg-[#111] animate-pulse" /> {/* Placeholder while loading */}
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-cover z-10"
                    sizes="(max-width: 768px) 100vw, 400px"
                    priority={absOffset <= 1}
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-black/40 z-20 transition-opacity duration-300" style={{ opacity: isActive ? 0 : 0.4 }} />
                </div>
                
                {/* Text underneath */}
                <motion.div 
                  className="mt-6 flex flex-col items-center justify-center text-center"
                  animate={{
                    opacity: absOffset > 1 ? 0 : 1,
                    y: absOffset > 0 ? 15 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-[#f97316] font-display font-bold text-lg mb-1.5 flex items-center gap-1 tracking-wider">
                    <span className="text-[#f97316]/70">#</span>{String(index + 1).padStart(2, '0')}
                  </div>
                  <div className="text-white font-medium text-sm md:text-base leading-tight max-w-[90%]">
                    {cert.title}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Preload the high-res image for the active certificate to prevent delay when opening modal */}
      <div className="hidden">
        <Image
          src={certificates[activeIndex].image}
          alt="preload"
          fill
          sizes="(max-width: 1024px) 100vw, 1024px"
          priority
        />
      </div>

      {/* Enlarge Modal */}
      <AnimatePresence>
        {enlargedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setEnlargedCert(null)}
          >
            {/* Modal Image Container */}
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full aspect-[4/3] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl mt-8"
              style={{
                 maxHeight: '75vh',
                 maxWidth: 'min(1024px, calc(75vh * 4/3))', // 4:3 ratio clamped to 75vh or 1024px
                 margin: '0 auto'
              }}
              onClick={(e) => e.stopPropagation()} // Prevent clicking image from closing it
            >
              <Image
                src={enlargedCert.image}
                alt={enlargedCert.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 1024px"
                priority
              />

              {/* Close Button Inside Image Container */}
              <button 
                onClick={() => setEnlargedCert(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 p-2 md:p-3 bg-black/40 hover:bg-black/70 backdrop-blur-md rounded-full text-white transition-all z-[110] cursor-pointer"
                title="Close"
              >
                <X size={20} className="md:w-6 md:h-6" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
