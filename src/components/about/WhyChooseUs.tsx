"use client";
import { motion } from "@/lib/motion";
import { RiStarFill, RiLightbulbFlashLine, RiBrushLine, RiTimerFlashLine } from "react-icons/ri";

const points = [
  {
    icon: <RiStarFill className="text-3xl text-emerald-300" />,
    title: "Trusted by 180+ brands",
    desc: "Proven design excellence backed by real results.",
  },
  {
    icon: <RiLightbulbFlashLine className="text-3xl text-emerald-300" />,
    title: "Creative Strategy",
    desc: "Every design is backed by deep brand research.",
  },
  {
    icon: <RiBrushLine className="text-3xl text-emerald-300" />,
    title: "Premium Quality",
    desc: "Pixel-perfect visuals crafted with precision.",
  },
  {
    icon: <RiTimerFlashLine className="text-3xl text-emerald-300" />,
    title: "Fast Delivery",
    desc: "Smart process → faster turnaround without compromise.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20">
      <h2 className="text-center text-3xl md:text-4xl font-semibold mb-14">
        Why <span className="text-emerald-300">Choose Us</span>
      </h2>

      <div className="grid md:grid-cols-4 gap-10 max-w-6xl mx-auto px-6">
        {points.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-8 bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl shadow-xl text-center"
          >
            <div className="mb-4 flex justify-center">{item.icon}</div>
            <h3 className="font-semibold mb-2">{item.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
