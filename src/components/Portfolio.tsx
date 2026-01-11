"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "@/lib/motion";
import { useEffect, useRef, useState } from "react";

/* -----------------------------------------------
   TYPES
------------------------------------------------ */
export interface FeaturedItem {
  id: number;
  brand: string;
  images: string[];
}

interface FeaturedCardProps {
  item: FeaturedItem;
  index: number;
  onOpen: (item: FeaturedItem, index: number) => void;
}

interface FullscreenPreviewProps {
  item: FeaturedItem;
  index: number;
  onClose: () => void;
}

/* -----------------------------------------------
   DATA (unchanged)
------------------------------------------------ */
const featuredItems = [
  {
    id: 1,
    brand: "Ilac Naturals",
    images: [
      "/assets/images/portfolio/Showcase/illac (1).jpg",
      "/assets/images/portfolio/Showcase/illac (2).jpg",
      "/assets/images/portfolio/Showcase/illac (3).jpg",
      "/assets/images/portfolio/Showcase/illac (4).jpg",
      "/assets/images/portfolio/Showcase/illac (5).jpg",
      "/assets/images/portfolio/Showcase/illac (6).jpg",
      "/assets/images/portfolio/Showcase/illac (7).jpg",
      "/assets/images/portfolio/Showcase/illac (8).jpg",
      "/assets/images/portfolio/Showcase/illac (9).jpg",
    ],
  },
  {
    id: 2,
    brand: "Little Escape Restro and Hotel",
    images: [
      "/assets/images/portfolio/Social media/Post (55).jpg",
      "/assets/images/portfolio/Social media/Post (56).jpg",
      "/assets/images/portfolio/Social media/Post (72).jpg",
      "/assets/images/portfolio/Social media/Post (73).jpg",
      "/assets/images/portfolio/Social media/Post (81).jpg",
      "/assets/images/portfolio/Social media/Post (92).jpg",
    ],
  },
  {
    id: 3,
    brand: "RACE Academy",
    images: [
      "/assets/images/portfolio/Social media/Post (112).jpg",
      "/assets/images/portfolio/Social media/Post (136).jpg",
      "/assets/images/portfolio/Social media/Post (179).jpg",
      "/assets/images/portfolio/Social media/Post (187).jpg",
      "/assets/images/portfolio/Social media/Post (224).jpg",
    ],
  },
  {
    id: 4,
    brand: "Naturals Icecream",
    images: [
        "/assets/images/portfolio/Showcase/Post (4).jpg",
        "/assets/images/portfolio/Showcase/Post (5).jpg",
        "/assets/images/portfolio/Showcase/Post (6).jpg",
        "/assets/images/portfolio/Showcase/Post (7).jpg",
        "/assets/images/portfolio/Showcase/Post (8).jpg",
    ],
  },
  {
    id: 5,
    brand: "Jharana Resort",
    images: [
      "/assets/images/portfolio/Social media/Post (79).jpg",
      "/assets/images/portfolio/Social media/Post (90).jpg",
      "/assets/images/portfolio/Social media/Post (99).jpg",
      "/assets/images/portfolio/Social media/Post (107).jpg",
      "/assets/images/portfolio/Social media/Post (114).jpg",
    ],
  },
  {
    id: 6,
    brand: "S'Cube Restaurent",
    images: [
      "/assets/images/portfolio/Social media/Post (83).jpg",
      "/assets/images/portfolio/Social media/Post (102).jpg",
      "/assets/images/portfolio/Social media/Post (144).jpg",
      "/assets/images/portfolio/Social media/Post (145).jpg",
      "/assets/images/portfolio/Social media/Post (157).jpg",
      "/assets/images/portfolio/Social media/Post (206).jpg",
    ],
  },
  {
    id: 7,
    brand: "Vagbhatt",
    images: [
      "/assets/images/portfolio/Social media/Post (12).jpg",
      "/assets/images/portfolio/Social media/Post (16).jpg",
      "/assets/images/portfolio/Social media/Post (18).jpg",
      "/assets/images/portfolio/Social media/Post (21).jpg",
      "/assets/images/portfolio/Social media/Post (23).jpg",
      "/assets/images/portfolio/Social media/Post (29).jpg",
      "/assets/images/portfolio/Social media/Post (35).jpg",
      "/assets/images/portfolio/Social media/Post (44).jpg",
      "/assets/images/portfolio/Social media/Post (43).jpg",
    ],
  },
  {
    id: 8,
    brand: "Kathane Jwellers",
    images: [
      "/assets/images/portfolio/Social media/Post (80).jpg",
      "/assets/images/portfolio/Social media/Post (91).jpg",
      "/assets/images/portfolio/Social media/Post (98).jpg",
    ],
  },
  {
    id: 9,
    brand: "Highview Restaurent",
    images: [
      "/assets/images/portfolio/Social media/Post (75).jpg",
      "/assets/images/portfolio/Social media/Post (81).jpg",
      "/assets/images/portfolio/Social media/Post (130).jpg",
      "/assets/images/portfolio/Social media/Post (146).jpg",
      "/assets/images/portfolio/Social media/Post (158).jpg",
    ],
  },
  {
    id: 10,
    brand: "Coffee Secrets",
    images: [
      "/assets/images/portfolio/Social media/Post (95).jpg",
      "/assets/images/portfolio/Social media/Post (110).jpg",
      "/assets/images/portfolio/Social media/Post (160).jpg",
    ],
  },
];

/* -----------------------------------------------
   FULLSCREEN MODAL (unchanged)
------------------------------------------------ */
const FullscreenPreview = ({ item, index, onClose }: FullscreenPreviewProps) => {
  const [current, setCurrent] = useState(index);
  const total = item.images.length;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/80 backdrop-blur-md z-[999] flex items-center justify-center px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-3xl aspect-[4/5]"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
        >
          <Image
            src={item.images[current]}
            alt={item.brand}
            fill
            sizes="(max-width: 768px) 90vw, 800px"
            className="object-contain rounded-xl"
            // priority
          />

          {total > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrent((p) => (p - 1 + total) % total);
                }}
                className="absolute left-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/80 text-white"
              >
                ‹
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrent((p) => (p + 1) % total);
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/80 text-white"
              >
                ›
              </button>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

/* -----------------------------------------------
   FEATURED CARD (IMPROVED)
------------------------------------------------ */
const FeaturedCard = ({ item, index, onOpen }: FeaturedCardProps) => {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const hasMultiple = item.images.length > 1;

  /* Intersection Observer (only animate when visible) */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* Auto slideshow (desktop only + visible) */
  useEffect(() => {
    if (!visible || !hasMultiple) return;

    const isMobile = window.innerWidth < 768;
    if (isMobile) return;

    const delay = 3500 + Math.random() * 2500;
    const t = setInterval(
      () => setCurrent((p) => (p + 1) % item.images.length),
      delay
    );

    return () => clearInterval(t);
  }, [visible, hasMultiple, item.images.length]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      onClick={() => onOpen(item, current)}
      className="group relative cursor-pointer overflow-hidden rounded-2xl bg-slate-900/70 border border-white/10"
    >
      {/* Image Wrapper (stable height → CLS safe) */}
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <Image
              src={item.images[current]}
              alt={item.brand}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              placeholder="blur"
              blurDataURL="/assets/images/placeholders/brand-thumb.webp"
              loading={index < 5 ? "eager" : "lazy"}
              className="object-cover rounded-2xl"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition" />

      {/* Title */}
      <div className="absolute bottom-3 left-3 text-white opacity-0 group-hover:opacity-100 transition translate-y-2 group-hover:translate-y-0">
        <h3 className="text-sm font-medium">{item.brand}</h3>
      </div>
    </motion.div>
  );
};

/* -----------------------------------------------
   MAIN SECTION
------------------------------------------------ */
export default function FeaturedWorks() {
  const [modal, setModal] = useState<{
    item: FeaturedItem;
    index: number;
  } | null>(null);

  return (
    <section id="portfolio" className="relative bg-slate-950 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-4xl font-semibold text-white mb-10">
          Featured <span className="text-emerald-400">Work</span>
        </h2>

        <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {featuredItems.map((item, i) => (
            <FeaturedCard
              key={item.id}
              item={item}
              index={i}
              onOpen={(item, index) => setModal({ item, index })}
            />
          ))}
        </div>

        {modal && (
          <FullscreenPreview
            item={modal.item}
            index={modal.index}
            onClose={() => setModal(null)}
          />
        )}
      </div>

      <div className="flex justify-center mt-10">
        <a
          href="/portfolio"
          className="px-6 py-3 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400 hover:bg-emerald-500 hover:text-black transition backdrop-blur-md"
        >
          View Full Portfolio →
        </a>
      </div>
    </section>
  );
}
