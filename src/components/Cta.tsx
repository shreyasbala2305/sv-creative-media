"use client";
import { motion } from "@/lib/motion";
import Image from "next/image";

export default function CTA() {
  return (
    <section className="relative h-[60vh] w-full overflow-hidden">
      {/* Background (STATIC FIXED IMAGE) */}
      <div
        className="absolute inset-0 bg-fixed bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/images/CTA.webp')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />

      {/* CTA Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-white mb-6"
        >
          Ready to Grow Your Brand?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl text-gray-200 max-w-2xl mb-10"
        >
          Let’s elevate your digital presence with stunning creatives and strategic marketing solutions.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          href="/contact"
          className="px-8 py-3 bg-[#1DE28F] text-black font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          Contact Us
        </motion.a>
      </div>
    </section>
  );
}
