"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";

export default function BackToTopX() {
  const [visible, setVisible] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);

  // Magnetic cursor pull
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = (e: any) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - (rect.left + rect.width / 2));
    y.set(e.clientY - (rect.top + rect.height / 2));
  };

  const resetXY = () => {
    x.set(0);
    y.set(0);
  };

  // Parallax tilt based on cursor
  const rotateX = useTransform(y, [-40, 40], [8, -8]);
  const rotateY = useTransform(x, [-40, 40], [-8, 8]);
  const prefersReduced = typeof window !== "undefined" && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  useEffect(() => {
    const handler = () => {
      setVisible(window.scrollY > 300);

      const scrollPos = window.scrollY + window.innerHeight;
      const docHeight = document.body.offsetHeight;
      setNearFooter(docHeight - scrollPos < 300);
    };

    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && !nearFooter && (
        <motion.div
          style={{ rotateX, rotateY }}
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 50 }}
          transition={{ type: "spring", stiffness: 180, damping: 15 }}
          className="fixed bottom-6 right-6 z-[200] perspective-1000"
        >
          <motion.button
            onClick={scrollToTop}
            onMouseMove={mouseX}
            onMouseLeave={resetXY}
            whileHover={{ scale: 1.18 }}
            whileTap={{ scale: 0.92 }}
            className="
              relative h-14 w-14 rounded-full 
              bg-gradient-to-b from-emerald-400 to-emerald-600
              text-white shadow-[0_0_35px_rgba(16,185,129,0.55)]
              border border-white/10 backdrop-blur-xl
              flex items-center justify-center overflow-hidden
            "
          >
            {/* Up Arrow */}
            <motion.span
              animate={{ y: [-4, 0, -4] }}
              transition={{ repeat: Infinity, duration: 1.7, ease: "easeInOut" }}
              className="text-3xl font-bold drop-shadow-lg"
            >
              ↑
            </motion.span>

            {/* Dynamic Neon Sweep */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ x: ["-150%", "150%"] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
              style={{ rotate: "35deg" }}
            />

            {/* Pulsing Energy Aura */}
            <motion.div
              className="absolute inset-0 rounded-full blur-2xl bg-emerald-400/25"
              animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
            />

            {/* Outer Glow Ring */}
            {/* <motion.div
              className="absolute inset-0 rounded-full border border-emerald-300/30"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 2 }}
            /> */}
            
            <motion.div
              animate={prefersReduced ? undefined : { rotate: 360 }}
              transition={prefersReduced ? undefined : { repeat: Infinity, duration: 18, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-emerald-400/40 will-change-transform"
            />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
