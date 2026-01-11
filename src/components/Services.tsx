"use client";
import { motion } from "@/lib/motion";
import {
  RiBrushLine,
  RiLayout5Line,
  RiMegaphoneLine,
  RiCamera3Line,
  RiPenNibLine,
  RiCodeBoxLine,
} from "react-icons/ri";
import { MiniServicesBlock } from "./MiniServicesBlock.tsx";
import { useLazyAppear } from "@/utils/useLazyAppear";

const services = [
  {
    title: "Social Media Management",
    description:
      "End-to-end content planning, posting, and community management for platforms like Instagram and Facebook.",
    icon: <RiMegaphoneLine />,
  },
  {
    title: "Branding & Logo Design",
    description:
      "Visual identity, logo design, brand guidelines, and creatives that make your business memorable.",
    icon: <RiPenNibLine />,
  },
  {
    title: "Performance Marketing",
    description:
      "Result-driven ad campaigns that focus on leads, conversions, and measurable ROI.",
    icon: <RiLayout5Line />,
  },
  {
    title: "Photography & Videography",
    description:
      "Professional shoots for products, interiors, events, and brand stories.",
    icon: <RiCamera3Line />,
  },
  {
    title: "Graphics Design",
    description:
      "Stunning visuals, banners, brochures, posters, and creatives that elevate your brand’s online presence.",
    icon: <RiBrushLine />,
  },
  {
    title: "Web Design & Development",
    description:
      "Modern, mobile-friendly, fast-loading websites designed to convert visitors into customers.",
    icon: <RiCodeBoxLine />,
  },
];

export default function Services() {
   const { ref, isVisible } = useLazyAppear();
  return (
    <section id="services" className="py-24 bg-[#050F1A] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Top Title */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-4xl font-bold mb-4"
        >
          Services
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center text-gray-300 max-w-2xl mx-auto mb-16 text-lg"
        >
          Everything your brand needs to shine online.
        </motion.p>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{
                scale: 1.05,
                y: -6,
                transition: { duration: 0.2 },
              }}
              className="
              relative group p-[2px] rounded-2xl
              bg-gradient-to-br from-[#1DE28F]/40 via-transparent to-[#1DE28F]/10
              hover:from-[#1DE28F]/60 hover:to-[#1DE28F]/20
              transition-all
            "
            >
              {/* Inner Card */}
              <div
                className="
                bg-[#0B1A2A]/90 backdrop-blur-xl rounded-2xl p-8 
                h-full border border-white/5 group-hover:border-[#1DE28F]/30 
                transition-all
              "
              >
                {/* Animated Icon */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  animate={{ rotate: [0, 4, -4, 0] }}
                  exit={{opacity: 0.5}}
                  transition={{ repeat: Infinity, duration: 4, delay: i * 0.9 }}
                  className="text-5xl mb-6 text-[#1DE28F]"
                >
                  {service.icon}
                </motion.div>

                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {service.description}
                </p>
                <MiniServicesBlock />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
