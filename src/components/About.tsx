"use client";

import { motion } from "@/lib/motion";
import { MiniAboutBlock } from "./MiniAboutBlock";
import { useLazyAppear } from "@/utils/useLazyAppear";
import AboutMobileTabs from "./AboutMobileTabs";

export default function AboutFinal() {
   const { ref, isVisible } = useLazyAppear();
  return (
    <section id="about" className="py-24 px-6 bg-[#050B16] text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* LEFT SIDE — Using AboutB text, clean and professional */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-green-400 tracking-[0.25em] text-sm mb-4"
          >
            ABOUT US
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-bold leading-tight mb-6"
          >
            Turning ideas into scroll-stopping visuals.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-gray-300 text-lg leading-relaxed mb-6"
          >
            SV Creative Media is a social media and branding agency helping 
            businesses create eye-catching creatives, engaging content, and 
            effective marketing strategies to grow digitally.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-gray-300 text-lg leading-relaxed"
          >
            We collaborate with hospitality, restaurants, real estate, academies, 
            medical sector and more to build memorable brands through strategic 
            storytelling and stunning visuals.
          </motion.p>
          <MiniAboutBlock />
        </div>

        {/* RIGHT SIDE — Premium Glass Cards from AboutA */}
        <div className="flex flex-col gap-6">

          {/* Mission */}
          <motion.div
            whileHover={{ y: -5, scale: 1.01 }}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg 
                       hover:border-green-400/30 transition-all"
          >
            <h3 className="text-xl font-semibold mb-2 text-white">Our Mission</h3>
            <p className="text-gray-300">
              Provide high-quality work and powerful social media strategies that 
              help your business grow with creative and engaging content.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            whileHover={{ y: -5, scale: 1.01 }}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg 
                       hover:border-green-400/30 transition-all"
          >
            <h3 className="text-xl font-semibold mb-2 text-white">Our Vision</h3>
            <p className="text-gray-300">
              To become a trusted creative partner for brands, delivering content 
              that resonates and builds long-term affinity.
            </p>
          </motion.div>

          {/* Service Areas */}
          {/* <motion.div
            whileHover={{ y: -5, scale: 1.01 }}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg 
                       hover:border-green-400/30 transition-all"
          >
            <h3 className="text-xl font-semibold mb-3 text-white">Service Areas</h3>

            <div className="grid grid-cols-2 gap-y-2 text-gray-300 text-sm">
              <p>Hospitality Sector</p>
              <p>Restaurant Sector</p>
              <p>Real Estate</p>
              <p>Water Parks</p>
              <p>Medical Sector</p>
              <p>Academies & Institutes</p>
            </div>
          </motion.div> */}
          <motion.div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg">
            <h3 className="text-xl font-semibold mb-2 text-white">Why Brands Choose Us</h3>
            <p className="text-gray-300">
              Fast delivery, unique creative ideas, and consistency in branding across platforms.
            </p>
          </motion.div>

        </div>
        {/* <AboutMobileTabs /> */}
      </div>
    </section>
  );
}

