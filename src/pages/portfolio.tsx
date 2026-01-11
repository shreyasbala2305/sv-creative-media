"use client";

import Head from "next/head";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "@/lib/motion";
import BackToHome from "@/components/BackToHome";
import PortfolioAutoImage from "@/components/PortfolioAutoImage";
import {
  portfolioItems,
  PortfolioCategory,
  PortfolioItem,
} from "@/data/portfolioItems";
import BackToTopX from "@/components/BackToTopX";
import Footer from "@/components/Footer";

/* ---------------------------------------
   Categories
--------------------------------------- */
const categories: PortfolioCategory[] = [
  "all",
  "logo",
  "brochure",
  "menu",
  "packaging",
  "social",
  "visiting-card",
];

/* ---------------------------------------
   Lightbox State
--------------------------------------- */
type LightboxState = {
  isOpen: boolean;
  item: PortfolioItem | null;
  index: number;
};

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("all");
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState>({
    isOpen: false,
    item: null,
    index: 0,
  });

  const filteredItems =
    activeCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((i) => i.category === activeCategory);

  const openLightbox = (item: PortfolioItem, index: number) => {
    setLightbox({ isOpen: true, item, index });
  };

  const closeLightbox = () =>
    setLightbox({ isOpen: false, item: null, index: 0 });

  const nextImage = () => {
    if (!lightbox.item) return;
    setLightbox((p) => ({
      ...p,
      index: (p.index + 1) % p.item!.images.length,
    }));
  };

  const prevImage = () => {
    if (!lightbox.item) return;
    setLightbox((p) => ({
      ...p,
      index:
        (p.index - 1 + p.item!.images.length) %
        p.item!.images.length,
    }));
  };

  return (
    <>
      <BackToHome />
       <Head>
         {/* 🔥 PAGE TITLE (High CTR) */}
         <title>
           Portfolio | SV Creative Media – Branding, Logo Design, Packaging, Social Media & Creative Work
         </title>

         {/* 🔥 META DESCRIPTION (Keyword-rich) */}
         <meta
          name="description"
          content="Browse SV Creative Media’s premium portfolio featuring logo design, branding, packaging, menu design, brochure design, social media creatives, and visiting card work across multiple industries."
        />

        {/* 🔑 HIGH-INTENT KEYWORDS FOR THIS PAGE */}
        <meta
          name="keywords"
          content="branding portfolio, graphic design portfolio, social media creatives portfolio, logo design portfolio, packaging design portfolio, menu design portfolio, brochure design portfolio, visiting card design portfolio, creative agency work"
        />

        {/* FAVICON */}
        {/* <link rel="icon" href="/assets/images/logo/Icon SV.png" /> */}
        <link rel="icon" href="/assets/icons/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/assets/icons/site.webmanifest" />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/icons/favicon-16x16.png" />

        {/* CANONICAL URL */}
        <link rel="canonical" href="https://svcreativemedia.com/portfolio" />

        {/* SOCIAL PREVIEW (OpenGraph) */}
        <meta property="og:title" content="SV Creative Media – Creative Portfolio" />
        <meta
          property="og:description"
          content="Explore our best branding, logo design, packaging, menu design, social media posts and brochure design projects."
        />
        <meta property="og:image" content="https://svcreativemedia.com/assets/images/seo/portfolio_cover.jpg" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://svcreativemedia.com/portfolio" />

        {/* TWITTER / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SV Creative Media – Creative Portfolio" />
        <meta
          name="twitter:description"
          content="Premium design portfolio including logos, social creatives, packaging, menus, brochures and more."
        />
        <meta name="twitter:image" content="https://svcreativemedia.com/assets/images/seo/portfolio_cover.jpg" />

        {/* 🔥 SCHEMA: BREADCRUMBS */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://svcreativemedia.com",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Portfolio",
                  item: "https://svcreativemedia.com/portfolio",
                },
              ],
            }),
          }}
        />

        {/* 🔥 SCHEMA: PORTFOLIO AS ITEM LIST (Google LOVES this) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: "SV Creative Media Portfolio",
              image: "/assets/images/og/schema-image.jpg",
              email: "svcreativemedia@gmail.com",
              telephone: "+91 73874 54969",
              description:
                "A curated portfolio of branding, graphic design, social media, and packaging work created by SV Creative Media.",
              itemListElement: portfolioItems.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: item.brand,
                url: `https://svcreativemedia.com/portfolio#${item.id}`,
                image: item.images[0],
                category: item.category,
              })),
            }),
          }}
        />
      </Head>

      <main className="min-h-screen bg-slate-950 text-slate-50">
        {/* -------------------------------- HEADER -------------------------------- */}
        <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-slate-900 to-slate-950">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.25),transparent_60%)] pointer-events-none" />

          <div className="relative mx-auto max-w-6xl px-4 pt-24 pb-12">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-4xl md:text-5xl font-semibold"
            >
              Our <span className="text-emerald-300">Creative Work</span>
            </motion.h1>

            <p className="mt-4 max-w-2xl mx-auto text-center text-slate-400">
              Branding, social media creatives, packaging, menus & visual
              storytelling.
            </p>

            {/* FILTERS */}
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs capitalize transition
                      ${
                        active
                          ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/50"
                          : "border border-white/10 text-slate-400 hover:text-emerald-200"
                      }`}
                  >
                    {cat.replace("-", " ")}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* -------------------------------- GRID -------------------------------- */}
        <section className="relative py-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.15),transparent_60%)] pointer-events-none" />

          <div className="relative mx-auto max-w-6xl px-4">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
            >
              {filteredItems.map((item, idx) => {
                const hasMultiple = item.images.length > 1;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    onMouseEnter={() => setHoveredCardId(item.id)}
                    onMouseLeave={() => setHoveredCardId(null)}
                    onClick={() => openLightbox(item, 0)}
                    className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 cursor-pointer"
                  >
                    {/* IMAGE */}
                    <PortfolioAutoImage item={item} />

                    {/* MULTI BADGE */}
                    {hasMultiple && (
                      <div className="absolute left-3 top-3 rounded-full bg-black/60 px-2 py-1 text-[10px] text-slate-100">
                        {item.images.length} shots
                      </div>
                    )}

                    {/* FOOTER */}
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                      <p className="text-xs uppercase tracking-widest text-emerald-300">
                        {item.category.replace("-", " ")}
                      </p>
                      <h3 className="text-sm font-semibold">
                        {item.brand}
                      </h3>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* -------------------------------- MODAL -------------------------------- */}
        <AnimatePresence>
          {lightbox.isOpen && lightbox.item && (
            <motion.div
              className="fixed inset-0 z-[90] bg-black/80 backdrop-blur flex items-center justify-center px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
            >
              <motion.div
                onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative max-w-4xl w-full bg-slate-900/90 rounded-3xl p-4"
              >
                <div className="mb-3 flex justify-between items-center">
                  <div>
                    <p className="text-xs text-emerald-300 uppercase tracking-widest">
                      {lightbox.item.category.replace("-", " ")}
                    </p>
                    <h2 className="text-lg font-semibold">
                      {lightbox.item.brand}
                    </h2>
                  </div>

                  <button
                    onClick={closeLightbox}
                    className="text-xs px-3 py-1 rounded-lg bg-white/10"
                  >
                    Close
                  </button>
                </div>

                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-black/40">
                  <Image
                    src={lightbox.item.images[lightbox.index]}
                    alt="Preview"
                    fill
                    className="object-contain"
                  />

                  {lightbox.item.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-xl bg-black/60 h-8 w-8 rounded-full"
                      >
                        ‹
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xl bg-black/60 h-8 w-8 rounded-full"
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <BackToTopX />
      <Footer />
    </>
  );
}
