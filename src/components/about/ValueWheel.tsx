"use client";
import { motion } from "@/lib/motion";

export default function ValuesWheel() {
  return (
    <section className="py-24 relative">
      <h2 className="text-center text-3xl md:text-4xl font-semibold mb-12">
        Our <span className="text-emerald-300">Core Values</span>
      </h2>

      <div className="relative mx-auto w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">

        {/* Rotating Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          className="absolute inset-0 rounded-full border-2 border-emerald-400/40"
        />

        {/* Glow Pulse */}
        <div className="absolute inset-0 rounded-full bg-emerald-400/10 blur-3xl animate-pulse" />

        <div className="text-center">
          <h3 className="text-xl font-semibold mb-3 text-emerald-300">
            Creativity
          </h3>
          <p className="text-slate-400 text-sm max-w-xs mx-auto">
            Innovation and artistic design shape everything we create.
          </p>
        </div>
      </div>
    </section>
  );
}
