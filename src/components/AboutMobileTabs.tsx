"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiTarget,
  FiEye,
  FiGrid,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";

export default function AboutMobileTabs() {
  const tabs = [
    {
      id: "mission",
      title: "Our Mission",
      icon: FiTarget,
      content:
        "To empower businesses with high-impact branding, creative design and digital storytelling that drives trust, engagement and long-term growth.",
      color: "from-emerald-400 to-teal-300",
    },
    {
      id: "vision",
      title: "Our Vision",
      icon: FiEye,
      content:
        "To become the most trusted creative partner for brands seeking a strong digital identity and visually compelling communication across platforms.",
      color: "from-cyan-400 to-blue-300",
    },
    {
      id: "services",
      title: "Service Areas",
      icon: FiGrid,
      content:
        "Logo Design, Branding, Social Media Creatives, Menu Design, Packaging, Brochures, Ads Creatives, Visiting Cards & Digital Campaign Graphics.",
      color: "from-purple-400 to-pink-300",
    },
  ];

  const [open, setOpen] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to opened tab
  useEffect(() => {
    if (!open) return;
    const tabEl = document.getElementById(`tab-${open}`);
    if (tabEl) {
      tabEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [open]);

  return (
    <div className="md:hidden px-4 mt-12 space-y-6" ref={containerRef}>
      {tabs.map((tab, index) => {
        const isOpen = open === tab.id;
        const Icon = tab.icon;

        return (
          <motion.div
            key={tab.id}
            id={`tab-${tab.id}`}
            layout
            transition={{ layout: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
            className="relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-xl
                       shadow-[0_8px_40px_-8px_rgba(0,0,0,0.5)]"
          >
            {/* Liquid blob animation */}
            <motion.div
              className="absolute inset-0 opacity-30 blur-2xl pointer-events-none"
              animate={{
                background: [
                  `radial-gradient(circle at 20% 20%, rgba(0,255,180,0.25), transparent)`,
                  `radial-gradient(circle at 80% 60%, rgba(0,180,255,0.25), transparent)`,
                  `radial-gradient(circle at 50% 80%, rgba(255,0,180,0.25), transparent)`,
                ],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                repeatType: "mirror",
              }}
            />

            {/* Header */}
            <motion.button
              onClick={() => setOpen(isOpen ? null : tab.id)}
              whileTap={{ scale: 0.97 }}
              className="w-full relative z-10 flex items-center justify-between px-6 py-5"
            >
              <div className="flex items-center gap-4">
                {/* Morphing icon */}
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: isOpen ? 1.15 : 1 }}
                  transition={{ duration: 0.3 }}
                  className="p-2 rounded-xl bg-black/20 backdrop-blur-md border border-white/10"
                >
                  <Icon className={`text-xl ${isOpen ? "text-emerald-300" : "text-slate-300"}`} />
                </motion.div>

                {/* Title */}
                <motion.span
                  animate={{
                    color: isOpen ? "#6ee7b7" : "#e2e8f0",
                  }}
                  transition={{ duration: 0.3 }}
                  className="text-lg font-bold tracking-wide"
                >
                  {tab.title}
                </motion.span>
              </div>

              {/* Chevron Animation */}
              <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
                {isOpen ? (
                  <FiChevronUp className="text-emerald-300 text-2xl" />
                ) : (
                  <FiChevronDown className="text-slate-400 text-2xl" />
                )}
              </motion.div>
            </motion.button>

            {/* Animated Intro Divider */}
            {isOpen && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.45 }}
                className={`h-[1px] w-full bg-gradient-to-r ${tab.color}`}
              />
            )}

            {/* Content Reveal */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="px-6 pb-6 relative z-10"
                >
                  <motion.p
                    initial={{ y: 10 }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-slate-300 leading-relaxed text-[15px]"
                  >
                    {tab.content}
                  </motion.p>

                  {/* Liquid glowing bottom line */}
                  <motion.div
                    className={`mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r ${tab.color}`}
                    initial={{ width: 0 }}
                    animate={{ width: 80 }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
