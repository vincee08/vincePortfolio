"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [loading, setLoading]   = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setLoading(false);
            document.body.style.overflow = "unset";
          }, 600);
          return 100;
        }
        return prev + Math.floor(Math.random() * 14) + 5;
      });
    }, 90);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.08,
            transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
        >
          {/* Ambient glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-white/[0.03] rounded-full blur-[120px]" />
          </div>

          {/* Grid overlay */}
          <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />

          <div className="relative flex flex-col items-center z-10">
            {/* Wordmark */}
            <motion.div
              initial={{ y: 28, opacity: 0 }}
              animate={{ y: 0,  opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="mb-12"
            >
              <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tighter text-white">
                VINCE
                <span className="text-[#C6BCAF]">.</span>
                BULADACO
              </h1>
              <p className="mt-2 text-center text-[0.65rem] uppercase tracking-[0.35em] text-white/30">
                Portfolio
              </p>
            </motion.div>

            {/* Progress Bar */}
            <div className="w-56 md:w-80 h-px bg-white/10 rounded-full overflow-hidden relative">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.18 }}
                className="h-full bg-white rounded-full shadow-[0_0_12px_rgba(231, 227, 218,0.4)]"
              />
            </div>

            {/* Status */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="mt-5 flex items-center space-x-3"
            >
              <span className="text-[0.65rem] uppercase tracking-[0.25em] text-white/30 font-medium">
                Initialising
              </span>
              <span className="text-[0.65rem] text-white/60 font-bold tabular-nums">
                {Math.min(progress, 100)}%
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
