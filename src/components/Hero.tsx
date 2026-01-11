// components/Hero.tsx
"use client";

import Image from "next/image";
import { useRouter } from "next/router";
import { smoothScrollTo } from "@/utils/scrollTo";
import { useEffect, useState } from "react";
import { motion } from "@/lib/motion";

export default function Hero() {
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);

  const handleHeroAction = async (id: string) => {
    if (router.pathname === "/") {
      smoothScrollTo(id);
    } else {
      await router.push("/");
      setTimeout(() => smoothScrollTo(id), 350);
    }
  };

  // Parallax (desktop only)
  useEffect(() => {
    const handleScroll = () => {
      const bg = document.getElementById("hero-bg");
      if (!bg || window.innerWidth < 768) return;
      bg.style.transform = `translateY(${window.scrollY * 0.2}px)`;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[73vh] md:min-h-screen overflow-hidden text-slate-50"
    >
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0">

        {/* Desktop BG */}
        <div id="hero-bg" className="hidden md:block absolute inset-0">
          <Image
            src="/assets/images/BG.webp"
            alt="Creative studio background"
            fill
            priority
            sizes="100vw"
            className={`object-cover transition-opacity duration-700 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setLoaded(true)}
            placeholder="blur"
            blurDataURL="/assets/images/BG-blur.webp"
          />
        </div>

        {/* Mobile BG */}
        <div className="md:hidden absolute inset-0">
          <Image
            src="/assets/images/BG_Mobile.webp"
            alt="Creative studio background mobile"
            fill
            priority
            sizes="100vw"
            className={`object-cover transition-opacity duration-700 ${
              loaded ? "opacity-100" : "opacity-0 blur-lg"
            }`}
            onLoad={() => setLoaded(true)}
            placeholder="blur"
            blurDataURL="/assets/images/BG-blur.webp"
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-slate-950 to-transparent" />
      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-6 pt-28 md:pt-32">

        {/* Studio Badge */}
        {/* <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 mb-6"
        >
          <span className="h-px w-10 bg-emerald-400/70" />
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-300">
            Creative Branding Studio
          </p>
        </motion.div> */}

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-2xl text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight"
        >
          Crafting Visual Stories
          <span className="block text-slate-200 font-normal">
            for Brands That Want to Be Remembered
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 max-w-lg text-base md:text-lg text-slate-300"
        >
          We design identities, social media creatives, and brand experiences
          that feel intentional, consistent, and impactful.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap gap-2"
        >
          <button
            onClick={() => handleHeroAction("contact")}
            className="rounded-full bg-[#ff4141] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#ff4141]/40 hover:bg-[#ff2c2c] transition"
          >
            Book Consultation
          </button>

          <button
            onClick={() => handleHeroAction("portfolio")}
            className="rounded-full border border-white/30 px-7 py-3 text-sm font-medium text-white backdrop-blur hover:border-white/60 transition"
          >
            View Portfolio
          </button>
        </motion.div>
      </div>
    </section>
  );
}

// // components/Hero.tsx
// "use client";

// import Image from "next/image";
// import { useRouter } from "next/router";
// import { smoothScrollTo } from "@/utils/scrollTo";
// import { useEffect, useState } from "react";
// import { motion } from "@/lib/motion";

// export default function Hero() {
//   const router = useRouter();
//   const [loaded, setLoaded] = useState(false);

//   const handleHeroAction = async (id: string) => {
//     if (router.pathname === "/") {
//       smoothScrollTo(id);
//     } else {
//       await router.push("/");
//       setTimeout(() => smoothScrollTo(id), 350);
//     }
//   };

//   return (
//     <section
//       id="hero"
//       className="relative min-h-screen overflow-hidden text-slate-50"
//     >
//       {/* ================= BACKGROUND ================= */}
//       <div className="absolute inset-0">
//         {/* Desktop BG */}
//         <div className="hidden md:block absolute inset-0">
//           <Image
//             src="/assets/images/BG.webp"
//             alt="Creative studio background"
//             fill
//             priority
//             sizes="100vw"
//             className={`object-cover transition-opacity duration-700 ${
//               loaded ? "opacity-100" : "opacity-0"
//             }`}
//             onLoad={() => setLoaded(true)}
//           />
//         </div>

//         {/* Mobile BG */}
//         <div className="md:hidden absolute inset-0">
//           <Image
//             src="/assets/images/BG-mobile.webp"
//             alt="Creative studio mobile background"
//             fill
//             priority
//             sizes="100vw"
//             className={`object-cover transition-opacity duration-700 ${
//               loaded ? "opacity-100" : "opacity-0"
//             }`}
//             onLoad={() => setLoaded(true)}
//           />
//         </div>

//         {/* Soft overlay */}
//         <div className="absolute inset-0 bg-black/45" />

//         {/* Editorial fade bottom */}
//         <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-slate-950 to-transparent" />
//       </div>

//       {/* ================= CONTENT ================= */}
//       <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 min-h-screen flex items-center">
//         <div className="w-full grid md:grid-cols-[1fr_auto] gap-10 items-center">

//           {/* LEFT — EDITORIAL TEXT */}
//           <div className="max-w-xl">

//             {/* Studio label */}
//             <motion.p
//               initial={{ opacity: 0, y: 14 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               className="mb-6 text-xs tracking-[0.3em] uppercase text-emerald-300"
//             >
//               Creative Studio
//             </motion.p>

//             {/* Editorial headline */}
//             <motion.h1
//               initial={{ opacity: 0, y: 22 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8 }}
//               className="text-[2.6rem] leading-tight font-semibold md:text-5xl lg:text-[3.6rem]"
//             >
//               We design brands  
//               <span className="block font-light text-slate-300">
//                 people remember.
//               </span>
//             </motion.h1>

//             {/* Thin editorial divider */}
//             <div className="w-14 h-[2px] bg-emerald-400/80 my-6" />

//             {/* Supporting copy */}
//             <motion.p
//               initial={{ opacity: 0, y: 16 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.15, duration: 0.6 }}
//               className="text-slate-300 text-base leading-relaxed max-w-md"
//             >
//               A branding and visual design studio crafting thoughtful
//               identities, social presence, and digital experiences for modern
//               businesses.
//             </motion.p>

//             {/* Actions */}
//             <motion.div
//               initial={{ opacity: 0, y: 16 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.25, duration: 0.6 }}
//               className="mt-8 flex flex-wrap gap-4"
//             >
//               <button
//                 onClick={() => handleHeroAction("contact")}
//                 className="rounded-full bg-emerald-400 px-7 py-3 text-sm font-semibold text-black shadow-lg hover:bg-emerald-300 transition"
//               >
//                 Start a Project
//               </button>

//               <button
//                 onClick={() => handleHeroAction("portfolio")}
//                 className="rounded-full border border-white/30 px-7 py-3 text-sm text-white hover:bg-white/10 transition"
//               >
//                 View Work
//               </button>
//             </motion.div>
//           </div>

//           {/* RIGHT — STUDIO META (EDITORIAL TOUCH) */}
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7 }}
//             className="hidden md:flex flex-col items-end text-right text-xs tracking-wide text-slate-300"
//           >
//             <span>Branding</span>
//             <span>Visual Design</span>
//             <span>Social Media</span>
//             <span>Packaging</span>
//           </motion.div>
//         </div>
//       </div>

//       {/* Scroll cue */}
//       <motion.div
//         animate={{ y: [0, 10, 0], opacity: [0.4, 1, 0.4] }}
//         transition={{ repeat: Infinity, duration: 1.6 }}
//         className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-slate-300"
//       >
//         ↓ Scroll
//       </motion.div>
//     </section>
//   );
// }
