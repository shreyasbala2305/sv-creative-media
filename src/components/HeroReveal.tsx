// components/HeroReveal.tsx
"use client";

import { useEffect, useState } from "react";

export default function HeroReveal() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // ❌ Prevent SSR mismatch
  if (!mounted) return null;

  return (
    <section
      className="
        relative z-20 bg-white
        -mt-[35vh] md:-mt-[45vh]
        rounded-t-[32px]
        shadow-[0_-30px_60px_rgba(0,0,0,0.25)]
      "
    >
      <div className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-3xl font-bold text-slate-900">
          What We Do
        </h2>

        <p className="mt-4 max-w-xl text-slate-600">
          We craft social media creatives, branding systems and digital strategies
          that help businesses grow with clarity and confidence.
        </p>
      </div>
    </section>
  );
}
