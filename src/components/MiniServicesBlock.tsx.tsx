import Link from "next/link";
import { motion } from "@/lib/motion";
import { RiSparklingLine } from "react-icons/ri";

export function MiniServicesBlock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mt-6"
    >
      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-sm text-slate-400 leading-relaxed"
      >
        Want to explore all the services we offer and how we help brands grow?
      </motion.p>

      {/* Link */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.55 }}
        className="inline-flex items-center gap-1.5 group cursor-pointer mt-2"
      >
        <Link href="/services">
          <span className="text-emerald-300 text-sm font-medium group-hover:text-emerald-200 transition tracking-wide">
            View all services
          </span>
        </Link>

        {/* Icon */}
        <motion.span
          whileHover={{ rotate: 20, scale: 1.15 }}
          transition={{ type: "spring", stiffness: 150, damping: 10 }}
        >
          <RiSparklingLine className="text-emerald-300 group-hover:text-emerald-200 text-base" />
        </motion.span>
      </motion.div>

      {/* Animated Underline */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "75px" }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="h-[1.5px] bg-emerald-400/40 rounded-full mt-1"
      />

      {/* Soft Glow */}
      <div className="mt-1 h-1 w-20 bg-emerald-300/10 blur-sm" />
    </motion.div>
  );
}
