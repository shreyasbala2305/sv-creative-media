"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "@/lib/motion";

export default function BackToHome() {
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastY && currentY > 80) {
        setHidden(true); // hide on scroll down
      } else {
        setHidden(false); // show on scroll up
      }
      setLastY(currentY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastY]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.9 }}
      animate={{
        opacity: hidden ? 0 : 1,
        y: hidden ? -20 : 0,
        scale: hidden ? 0.9 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 18,
      }}
      className="
        fixed top-5 left-5 z-[999]
        backdrop-blur-2xl bg-white/10 text-white
        px-5 py-2.5 rounded-full flex items-center gap-2
        shadow-[0_0_25px_rgba(29,226,143,0.20)]
        border border-white/20
        cursor-pointer
        transition-all duration-300 
        hover:shadow-[0_0_35px_rgba(29,226,143,0.55)]
        hover:bg-white/20
        group
      "
      style={{
        perspective: "800px",
      }}
      whileHover={{
        scale: 1.06,
        rotateX: 6,
        rotateY: -6,
      }}
      whileTap={{ scale: 0.97 }}
    >
      <Link href="/" className="flex items-center gap-3">
        <span
          className="
            text-xl
            group-hover:translate-x-[-3px]
            transition-all 
            text-primary
          "
        >
          ←
        </span>

        <span className="text-sm tracking-wide font-medium">
          Back to Home
        </span>
      </Link>
    </motion.div>
  );
}
