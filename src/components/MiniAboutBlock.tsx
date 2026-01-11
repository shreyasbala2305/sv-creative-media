import Link from "next/link";
import { motion } from "@/lib/motion";
import { RiArrowRightUpLine } from "react-icons/ri";

export function MiniAboutBlock() {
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
        Curious about our story, values and creative journey?
      </motion.p>

      {/* Link */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.55 }}
        className="inline-flex items-center gap-1.5 group cursor-pointer mt-2"
      >
        <Link href="/about">
          <span className="text-emerald-300 text-sm font-medium group-hover:text-emerald-200 transition tracking-wide">
            Learn more about us
          </span>
        </Link>

        {/* Icon */}
        <motion.span
          whileHover={{ x: 3, y: -3 }}
          transition={{ type: "spring", stiffness: 120, damping: 8 }}
        >
          <RiArrowRightUpLine className="text-emerald-300 group-hover:text-emerald-200 text-base" />
        </motion.span>
      </motion.div>

      {/* Animated Underline */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "70px" }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="h-[1.5px] bg-emerald-400/40 rounded-full mt-1"
      />

      {/* Soft Glow */}
      <div className="mt-1 h-1 w-16 bg-emerald-300/10 blur-sm" />
    </motion.div>
  );
}
