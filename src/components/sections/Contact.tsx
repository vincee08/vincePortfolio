"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

function FacebookIcon({ size = 20 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: portfolioData.personal.email,
    href: `mailto:${portfolioData.personal.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: (portfolioData.personal as any).phone,
    href: `tel:${(portfolioData.personal as any).phone}`,
  },
  {
    icon: FacebookIcon,
    label: "Facebook",
    value: "Vince Buladaco",
    href: "https://web.facebook.com/vi.n.ce.657493",
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: "@its.vince08",
    href: "https://www.instagram.com/its.vince08/",
  },
];

const statusColors: Record<string, string> = {
  available: "bg-emerald-500",
  busy:      "bg-white/40",
  limited:   "bg-white/60",
};

const inputClass =
  "w-full bg-[#111] border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/25 focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/25 transition-all duration-200 text-sm";

export function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView   = useInView(sectionRef, { once: true, margin: "-80px" });

  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "", botcheck: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess,    setIsSuccess]    = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check for spam bots
    if (formState.botcheck) {
      return; 
    }

    // Client-side Rate Limit check
    const currentMonth = new Date().getMonth();
    const storedData = localStorage.getItem("contactFormLimit");
    let limitData = storedData ? JSON.parse(storedData) : { month: currentMonth, count: 0 };
    
    if (limitData.month !== currentMonth) {
      limitData = { month: currentMonth, count: 0 };
    }
    
    if (limitData.count >= 100) {
      alert("System protection: You have reached the maximum allowed messages. Please email me directly.");
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "82c0d72d-0a64-4a3f-87e4-49d93f603ce7",
          name: formState.name,
          email: formState.email,
          subject: formState.subject,
          message: formState.message,
          from_name: "Portfolio Contact Form",
        }),
      });

      const result = await response.json();
      if (result.success) {
        // Increment the sent count in localStorage
        limitData.count += 1;
        localStorage.setItem("contactFormLimit", JSON.stringify(limitData));
        
        setIsSuccess(true);
        setFormState({ name: "", email: "", subject: "", message: "", botcheck: false });
        setTimeout(() => setIsSuccess(false), 5500);
      } else {
        alert("Something went wrong while sending your message. Please try again later.");
      }
    } catch (error) {
      alert("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-32 relative bg-transparent overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[40rem] h-[20rem] bg-white/[0.025] rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <div className="section-label mx-auto mb-6">
            <span
              className={`w-2 h-2 rounded-full animate-pulse ${
                statusColors[(portfolioData.personal as any).status] ?? "bg-white"
              }`}
            />
            {(portfolioData.personal as any).availability}
          </div>

          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter text-white mb-5">
            Let&apos;s Build Something{" "}
            <span className="text-gradient-mono">Exceptional</span>
          </h2>
          <p className="text-[#C6BCAF] text-lg leading-relaxed">
            Whether you have a specific project in mind or just want to explore
            how we can work together, I&apos;m always open to new opportunities.
          </p>
        </motion.div>

        {/* Columns */}
        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* ── Left — Contact Cards + Socials ─── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {contactMethods.map((method) => (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="group glass-card-solid p-6 rounded-2xl border border-white/[0.06] hover:border-white/[0.18] transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/6 border border-white/10 text-white flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-black transition-all duration-300">
                    <method.icon size={18} />
                  </div>
                  <h3 className="text-[0.65rem] font-bold text-[#C6BCAF] uppercase tracking-[0.2em] mb-1">
                    {method.label}
                  </h3>
                  <p className="text-white text-sm font-semibold truncate">
                    {method.value}
                  </p>
                </motion.a>
              ))}
            </div>

            {/* Social Links + Location */}
            <div className="flex items-center gap-6 pt-4">
              {[
                { href: portfolioData.personal.socials.linkedin, Icon: LinkedinIcon },
                { href: portfolioData.personal.socials.github,   Icon: GithubIcon  },
              ].map(({ href, Icon }) => (
                <motion.a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15 }}
                  className="text-white/35 hover:text-white transition-colors"
                >
                  <Icon size={22} />
                </motion.a>
              ))}

              <div className="h-6 w-px bg-white/10 mx-2" />

              <div>
                <p className="text-[0.6rem] uppercase tracking-[0.2em] text-white/30 font-bold mb-0.5">
                  Location
                </p>
                <p className="text-sm font-semibold text-white flex items-center gap-1.5">
                  <MapPin size={12} className="text-white/50" />
                  {portfolioData.personal.location}
                </p>
              </div>
            </div>
          </motion.div>

          {/* ── Right — Contact Form ───────────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="glass-card-solid p-8 md:p-10 rounded-3xl border border-white/[0.07] shadow-[0_24px_60px_rgba(32, 28, 25,0.5)]">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot Spam Protection (Hidden from real users, stops bots) */}
                <input 
                  type="checkbox" 
                  name="botcheck" 
                  className="hidden" 
                  style={{ display: 'none' }} 
                  checked={formState.botcheck}
                  onChange={(e) => setFormState({...formState, botcheck: e.target.checked})}
                />

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[0.7rem] font-bold text-[#C6BCAF] uppercase tracking-[0.15em]">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="John Doe"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[0.7rem] font-bold text-[#C6BCAF] uppercase tracking-[0.15em]">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="john@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[0.7rem] font-bold text-[#C6BCAF] uppercase tracking-[0.15em]">
                    Subject
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Project Inquiry"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[0.7rem] font-bold text-[#C6BCAF] uppercase tracking-[0.15em]">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your project..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-white text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2.5 hover:bg-[#C39173] transition-all disabled:opacity-50 cursor-pointer text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(231, 227, 218,0.08)]"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </motion.button>
              </form>

              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center bg-[#776A61]/95 backdrop-blur-md rounded-3xl"
                  >
                    <div className="text-center p-8">
                      <div className="w-16 h-16 bg-white/10 border border-white/20 rounded-full flex items-center justify-center mx-auto mb-5">
                        <CheckCircle2 size={28} className="text-white" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-[#C6BCAF] text-sm leading-relaxed">
                        Thank you for reaching out.
                        <br />
                        I&apos;ll get back to you shortly 🚀
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
