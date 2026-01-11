// PortfolioAutoImage.tsx (optimized)
"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function PortfolioAutoImage({ item }: { item: { images: string[]; brand?: string }}) {
  const images = item.images;
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // disable auto sliding on mobile and unless desktop & visible
  useEffect(() => {
    if (typeof window === "undefined") return;
    const isMobile = /Mobi|Android/i.test(navigator.userAgent);
    if (isMobile) return;

    if (!isVisible) return;
    const rand = 3500 + Math.random() * 2500;
    const t = setInterval(() => setIndex((p) => (p + 1) % images.length), rand);
    return () => clearInterval(t);
  }, [images.length, isVisible]);

  // IntersectionObserver to set isVisible (simple)
  useEffect(() => {
    const el = document.getElementById(`portfolio-thumb-${images[0].slice(-10)}`);
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        obs.disconnect();
      }
    }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [images]);

  // Only render the currently active image as a thumbnail (lazy).
  return (
    <div className="relative aspect-[4/5] overflow-hidden group cursor-pointer select-none" id={`portfolio-thumb-${images[0].slice(-10)}`}>
      <Image
        src={images[index]}
        alt={item.brand || "Portfolio image"}
        fill
        loading="lazy"
        sizes="(max-width: 640px) 100vw, 33vw"
        className="object-cover"
      />
      {/* small shots badge */}
      {images.length > 1 && <div className="absolute left-3 top-3 rounded-full bg-black/60 px-2 py-1 text-[10px] text-slate-100 backdrop-blur"> {images.length} shots </div>}
    </div>
  );
}

// "use client";

// import Image from "next/image";
// import { useEffect, useState } from "react";

// export default function PortfolioAutoImage({
//   item,
// }: {
//   item: { images: string[]; brand?: string };
// }) {
//   const images = item.images;
//   const [index, setIndex] = useState(0);
//   const [loaded, setLoaded] = useState(false);

//   /* Auto slide ONLY if multiple images */
//   useEffect(() => {
//     if (images.length <= 1) return;

//     const delay = 3500 + Math.random() * 2500;
//     const timer = setInterval(() => {
//       setLoaded(false); // reset for fade
//       setIndex((p) => (p + 1) % images.length);
//     }, delay);

//     return () => clearInterval(timer);
//   }, [images.length]);

//   return (
//     <div className="relative aspect-[4/5] w-full overflow-hidden">
//       {/* ---------- BRAND PLACEHOLDER ---------- */}
//       <div className="absolute inset-0 flex items-center justify-center bg-slate-900">
//         {/* subtle brand mark */}
//         <span className="text-xs tracking-widest uppercase text-emerald-400/40">
//           SV Creative Media
//         </span>
//       </div>

//       {/* ---------- REAL IMAGE ---------- */}
//       <Image
//         src={images[index]}
//         alt={item.brand || "Portfolio image"}
//         fill
//         sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
//         loading="lazy"
//         onLoad={() => setLoaded(true)}
//         className={`
//           object-cover
//           transition-opacity duration-700 ease-out
//           ${loaded ? "opacity-100" : "opacity-0"}
//         `}
//       />
//     </div>
//   );
// }
