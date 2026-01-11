"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatItem {
  label: string;
  value: number;
  suffix?: string;
}

const stats: StatItem[] = [
  { label: "Clients", value: 30, suffix: "+" },
  { label: "Projects", value: 160, suffix: "+" },
  { label: "Years of Experience", value: 4, suffix: "+" },
];

export default function Stats() {
  return (
    <section className="w-full py-24 bg-[#070E17] flex justify-center">
      <div className="max-w-6xl w-full grid md:grid-cols-3 gap-8 px-6">
        {stats.map((item, index) => (
          <StatCard key={index} {...item} delay={index * 0.2} />
        ))}
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  suffix,
  delay,
}: {
  label: string;
  value: number;
  suffix?: string;
  delay: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const [count, setCount] = useState(0);

  // Counter animation logic
  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 1200;
      const stepTime = 15;
      const increment = end / (duration / stepTime);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(Math.floor(start));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={
        isInView
          ? {
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 0.7, delay },
            }
          : {}
      }
      whileHover={{ scale: 1.05 }}
      className="
        rounded-2xl 
        px-10 py-12 
        bg-white/5 
        backdrop-blur-xl 
        border border-white/10 
        shadow-lg shadow-black/20
        text-center 
        transition-all duration-300
      "
    >
      <h3 className="text-5xl font-extrabold text-[#3AF0A8]">
        {count}
        {suffix}
      </h3>
      <p className="uppercase tracking-wide mt-2 text-gray-300 text-sm">
        {label}
      </p>
    </motion.div>
  );
}
