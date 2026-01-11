"use client";
import { motion } from "@/lib/motion";
import Image from "next/image";

const team = [
  {
    name: "Founder Name",
    role: "Creative Director",
    img: "/assets/images/about/team-1.jpg",
  },
  {
    name: "Co-Founder Name",
    role: "Brand Strategist",
    img: "/assets/images/about/team-2.jpg",
  },
  {
    name: "Senior Designer",
    role: "Visual Designer",
    img: "/assets/images/about/team-3.jpg",
  },
];

export default function Team() {
  return (
    <section className="py-20">
      <h2 className="text-center text-3xl md:text-4xl font-semibold mb-14">
        Meet Our <span className="text-emerald-300">Creative Team</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
        {team.map((member, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            className="text-center bg-slate-900/60 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-xl"
          >
            <div className="relative w-40 h-40 mx-auto mb-4">
              <Image
                src={member.img}
                alt={member.name}
                fill
                className="object-cover rounded-full"
              />
            </div>

            <h3 className="text-lg font-semibold">{member.name}</h3>
            <p className="text-emerald-300 text-sm">{member.role}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
