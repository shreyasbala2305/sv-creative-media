"use client";
import { motion } from "@/lib/motion";
import Image from "next/image";

const data = [
  {
    brand: "Café Bloom",
    challenge: "Low engagement + inconsistent branding",
    solution: "Complete visual identity revamp + social content overhaul",
    impact: "240% increase in engagement within 45 days",
    img: "/assets/images/case/case-1.jpg",
  },
  {
    brand: "Natural Icecream",
    challenge: "Needed attractive visuals for campaigns",
    solution: "Story-driven social creatives + premium packaging shots",
    impact: "Campaign reach improved by 3x",
    img: "/assets/images/case/case-2.jpg",
  },
];

export default function CaseStudies() {
  return (
    <section className="py-20">
      <h2 className="text-center text-3xl md:text-4xl font-semibold mb-14">
        Case <span className="text-emerald-300">Studies</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto px-6">
        {data.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-8 bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl shadow-xl"
          >
            <div className="relative h-52 w-full mb-5 rounded-xl overflow-hidden">
              <Image src={item.img} alt={item.brand} fill className="object-cover" />
            </div>

            <h3 className="text-xl font-semibold mb-2">{item.brand}</h3>

            <p className="text-slate-400 text-sm mb-2">
              <strong className="text-slate-200">Challenge:</strong> {item.challenge}
            </p>
            <p className="text-slate-400 text-sm mb-2">
              <strong className="text-slate-200">Solution:</strong> {item.solution}
            </p>
            <p className="text-emerald-300 text-sm">
              <strong>Impact:</strong> {item.impact}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
