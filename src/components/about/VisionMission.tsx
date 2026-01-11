"use client";
import { motion } from "@/lib/motion";

export default function VisionMission() {
  const cards = [
    {
      title: "Our Vision",
      content:
        "To build brands that inspire, communicate, and create lasting emotional connections with audiences.",
    },
    {
      title: "Our Mission",
      content:
        "To deliver powerful creative solutions that combine design, strategy, and storytelling for measurable growth.",
    },
  ];

  return (
    <section className="py-20 bg-slate-950">
      <h2 className="text-center text-3xl md:text-4xl font-semibold mb-12">
        Vision & <span className="text-emerald-300">Mission</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto px-6">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="p-10 bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl shadow-xl"
          >
            <h3 className="text-xl mb-4 font-semibold text-emerald-300">
              {card.title}
            </h3>
            <p className="text-slate-300 leading-relaxed text-sm">
              {card.content}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
