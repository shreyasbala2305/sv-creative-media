// pages/portfolio.tsx"use client";
"use client";
import { useState } from "react";
import Head from "next/head";
import Image from "next/image";

type Category = "all" | "post" | "logo" | "brochure" | "menu" | "reel";

type PortfolioItem = {
  id: number;
  title: string;
  category: Category;
  image: string;
};

const categories: { key: Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "post", label: "Social Media Posts" },
  { key: "logo", label: "Logos" },
  { key: "brochure", label: "Brochures" },
  { key: "menu", label: "Menus" },
  { key: "reel", label: "Reels / Thumbnails" },
];

// TODO: replace image paths with your real filenames
const items: PortfolioItem[] = [
  {
    id: 1,
    title: "Restaurant Social Media Creative",
    category: "post",
    image: "/images/portfolio/posts/post-1.jpg",
  },
  {
    id: 2,
    title: "Real Estate Branding Logo",
    category: "logo",
    image: "/images/portfolio/logos/logo-1.jpg",
  },
  {
    id: 3,
    title: "Hospitality Brochure Design",
    category: "brochure",
    image: "/images/portfolio/brochures/brochure-1.jpg",
  },
  // ...add all your items here
];

export default function PortfolioPage() {
  const [active, setActive] = useState<Category>("all");

  const filtered =
    active === "all" ? items : items.filter((item) => item.category === active);

  return (
    <>
      <Head>
        <title>Portfolio | SV Creative Media</title>
        <meta
          name="description"
          content="Showcase of social media creatives, branding, logo design, brochure design, menu design and reels by SV Creative Media."
        />
      </Head>

      <main className="min-h-screen bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <header className="mb-10 text-center">
            <h1 className="text-sm font-semibold uppercase tracking-[0.3em] text-red-500">
              Portfolio
            </h1>
            <p className="mt-3 text-3xl font-bold sm:text-4xl">
              Visual storytelling through the lens of creativity
            </p>
            <p className="mt-3 max-w-2xl mx-auto text-sm text-slate-300">
              Browse our work across different industries — hospitality,
              real-estate, water parks, academies, medical sector and more.
            </p>
          </header>

          {/* Filters */}
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActive(cat.key)}
                className={`rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-wide transition ${
                  active === cat.key
                    ? "border-red-500 bg-red-500 text-white"
                    : "border-slate-600 bg-slate-900/70 text-slate-200 hover:border-red-500 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 shadow-lg shadow-slate-900/40"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <p className="text-xs uppercase tracking-wide text-red-400">
                    {item.category}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
