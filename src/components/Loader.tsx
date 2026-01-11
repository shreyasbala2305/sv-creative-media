// Loader.tsx
"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Loader() {
  // show loader only until first paint or up to 300ms
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // hide loader asap on mount, but keep tiny fade for UX
    const t = setTimeout(() => setVisible(false), 300); // 300ms
    // also hide faster if page is already loaded
    if (document.readyState === "complete") {
      clearTimeout(t);
      setVisible(false);
    }
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0A0F1A] transition-opacity duration-300"
      style={{ pointerEvents: "none" }}
    >
      <div className="relative flex items-center justify-center">
        <div className="absolute w-56 h-56 rounded-full bg-emerald-500/8 blur-3xl animate-fadeIn" />
        <svg
          width="260"
          height="260"
          viewBox="0 0 260 260"
          className="absolute animate-spin-slow"
        >
          <circle
            cx="130"
            cy="130"
            r="115"
            stroke="white"
            strokeWidth="3"
            fill="none"
            strokeDasharray="720"
            strokeDashoffset="720"
            className="animate-strokeDraw"
          />
        </svg>

        {/* Inner Stroke */}
        <svg
          width="200"
          height="200"
          viewBox="0 0 200 200"
          className="absolute animate-spin-reverse"
        >
          <circle
            cx="100"
            cy="100"
            r="85"
            stroke="#34E09B"
            strokeWidth="3"
            fill="none"
            strokeDasharray="540"
            strokeDashoffset="540"
            className="animate-strokeDraw delay-200"
          />
        </svg>
        <Image
          src="/assets/images/logo/Icon SV.png"
          alt="SV Creative Media Logo"
          width={120}
          height={120}
          priority
          className="relative z-10"
        />
      </div>
    </div>
  );
}
