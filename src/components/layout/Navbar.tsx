"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "About",        href: "#about"         },
  { name: "Projects",     href: "#projects"       },
  { name: "Journey",      href: "#journey"        },
  { name: "Testimonials", href: "#testimonials"   },
  { name: "Contact",      href: "#contact"        },
];

export function Navbar() {
  const [isScrolled,      setIsScrolled]      = useState(false);
  const [isHidden,        setIsHidden]        = useState(false);
  const [mobileMenuOpen,  setMobileMenuOpen]  = useState(false);
  const [activeSection,   setActiveSection]   = useState("");
  const [lastScrollY,     setLastScrollY]     = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;

      // Keep navbar visible at all times when scrolling
      setIsHidden(false);
      setLastScrollY(y);
      setIsScrolled(y > 50);

      // Active section detection
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{
        y:       isHidden && !mobileMenuOpen ? -100 : 0,
        opacity: isHidden && !mobileMenuOpen ? 0    : 1,
      }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "py-3 bg-black/80 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_1px_24px_rgba(32, 28, 25,0.6)]"
          : "py-6 bg-transparent"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="relative z-10 text-xl font-bold font-display tracking-tight text-white hover:text-[#C39173] transition-colors">
          vnc.dev
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-7">
          {navLinks.map((link, index) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + index * 0.05 }}
                className="relative"
              >
                <Link
                  href={link.href}
                  className={cn(
                    "text-[0.72rem] uppercase tracking-[0.16em] font-semibold transition-colors duration-200",
                    isActive
                      ? "text-white"
                      : "text-[#C6BCAF] hover:text-white"
                  )}
                >
                  {link.name}
                </Link>
                {isActive && (
                  <motion.div
                    layoutId="activeNavLine"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-white"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
              </motion.div>
            );
          })}

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="px-5 py-2 bg-white text-black text-[0.72rem] font-bold rounded-full uppercase tracking-[0.12em] hover:bg-[#C39173] transition-colors shadow-[0_0_24px_rgba(231, 227, 218,0.08)]"
          >
            Hire Me
          </motion.a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2 relative z-10"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          <AnimatePresence mode="wait">
            {mobileMenuOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0,   opacity: 1 }}
                exit={{   rotate:  90,  opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={22} />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90,  opacity: 0 }}
                animate={{ rotate: 0,   opacity: 1 }}
                exit={{   rotate: -90,  opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={22} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1,  y: 0   }}
            exit={{    opacity: 0,  y: -16  }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-2xl border-b border-white/[0.06] px-6 py-8 flex flex-col space-y-5 md:hidden"
          >
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1,  x: 0   }}
                transition={{ delay: index * 0.04 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-semibold text-[#C6BCAF] hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1,  y: 0  }}
              transition={{ delay: 0.28 }}
              className="w-full py-4 text-center bg-white text-black font-bold rounded-xl hover:bg-[#C39173] transition-colors text-sm uppercase tracking-wider"
            >
              Let's Work Together
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
