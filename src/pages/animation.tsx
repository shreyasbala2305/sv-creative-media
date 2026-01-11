// pages/animations.tsx
"use client";

import type { NextPage } from "next";
import Head from "next/head";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sectionFade = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const AnimationsPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>
          Motion & Animation Services | SV Creative Media
        </title>

        <meta
          name="description"
          content="SV Creative Media creates premium motion graphics, logo animations, social media loops, and ad-ready video creatives that help brands stand out online."
        />

        {/* Canonical */}
        <link
          rel="canonical"
          href="https://svcreativemedia.com/animations"
        />

        {/* Basic Open Graph */}
        <meta
          property="og:title"
          content="Motion & Animation Services | SV Creative Media"
        />
        <meta
          property="og:description"
          content="Scroll through our motion & animation capabilities – logo reveals, social media loops, packaging animations, and ad creatives for growing brands."
        />
        {/* Replace with your final OG banner path */}
        <meta
          property="og:image"
          content="/assets/images/og-banner-animations.jpg"
        />
        <meta property="og:type" content="website" />

        {/* Twitter / X */}
        <meta
          name="twitter:title"
          content="Motion & Animation Services | SV Creative Media"
        />
        <meta
          name="twitter:description"
          content="Premium motion design and animation that bring your brand visuals to life."
        />
        <meta
          name="twitter:image"
          content="/assets/images/og-banner-animations.jpg"
        />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <div className="min-h-screen bg-slate-950 text-slate-50">
        <Navbar />

        <main className="pt-24 pb-16">
          {/* HERO */}
          <section className="relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_left,_rgba(29,226,143,0.22),transparent_55%),radial-gradient(circle_at_bottom_right,_rgba(56,189,248,0.25),transparent_60%)]" />

            <div className="relative max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
              <motion.div
                variants={sectionFade}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.6 }}
                className="grid gap-10 md:grid-cols-[1.6fr,1.2fr] items-center"
              >
                {/* Left */}
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.22em] text-emerald-200 mb-5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Motion & Animation Studio
                  </p>

                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight">
                    Make your brand
                    <span className="text-emerald-300">
                      {" "}
                      move, glow & stand out.
                    </span>
                  </h1>

                  <p className="mt-4 text-sm md:text-base text-slate-300 max-w-xl">
                    From looping social posts to logo reveals and packaging
                    animations, we craft motion that feels premium, on-brand,
                    and made to stop the scroll.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="#animation-services"
                      className="btn-premium inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-medium text-slate-900 shadow-[0_10px_35px_rgba(16,185,129,0.55)] hover:bg-emerald-300"
                    >
                      View Animation Services
                      <span className="text-lg">↗</span>
                    </a>

                    <a
                      href="#animation-process"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-500/60 bg-slate-900/60 px-4 py-2 text-xs md:text-sm text-slate-200 hover:border-emerald-400/60 hover:text-emerald-200 transition"
                    >
                      See how we work
                    </a>
                  </div>

                  {/* Mini bullets */}
                  <div className="mt-7 grid gap-4 sm:grid-cols-3 text-xs md:text-sm">
                    <div className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-3">
                      <p className="text-[11px] uppercase text-slate-400 tracking-[0.18em]">
                        For Social Media
                      </p>
                      <p className="mt-1 font-medium text-slate-50">
                        Short, loopable animations for Instagram & reels.
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-3">
                      <p className="text-[11px] uppercase text-slate-400 tracking-[0.18em]">
                        For Branding
                      </p>
                      <p className="mt-1 font-medium text-slate-50">
                        Logo stings, animated brand elements, reveal shots.
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-3">
                      <p className="text-[11px] uppercase text-slate-400 tracking-[0.18em]">
                        For Ads
                      </p>
                      <p className="mt-1 font-medium text-slate-50">
                        Ad-ready creatives optimised for performance.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right – “preview” block */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="relative"
                >
                  <div className="relative rounded-3xl border border-white/12 bg-slate-900/80 backdrop-blur-xl p-4 shadow-[0_25px_60px_rgba(0,0,0,0.8)]">
                    {/* Fake video frame */}
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 h-64 md:h-72">
                      {/* floating shapes */}
                      <motion.div
                        className="absolute -left-10 -top-10 h-28 w-28 rounded-full bg-emerald-400/20 blur-xl"
                        animate={{ y: [0, -10, 0], opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 8, repeat: Infinity }}
                      />
                      <motion.div
                        className="absolute -right-6 top-10 h-24 w-24 rounded-3xl border border-emerald-400/30 bg-slate-900/80"
                        animate={{ y: [0, 14, 0], rotate: [0, 6, 0] }}
                        transition={{ duration: 7, repeat: Infinity }}
                      />
                      <motion.div
                        className="absolute left-10 bottom-6 h-16 w-16 rounded-full border border-sky-400/40"
                        animate={{
                          x: [0, 10, 0],
                          y: [0, -6, 0],
                        }}
                        transition={{ duration: 6, repeat: Infinity }}
                      />

                      {/* Play button */}
                      <motion.button
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.95 }}
                        className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-emerald-400 text-slate-900 shadow-[0_0_0_8px_rgba(16,185,129,0.35)]"
                      >
                        <span className="ml-1 text-2xl">▶</span>
                      </motion.button>

                      <p className="absolute bottom-4 left-4 text-[11px] uppercase tracking-[0.22em] text-slate-300/80">
                        Sample motion preview
                      </p>
                    </div>

                    {/* Small stats row */}
                    <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
                      <div className="rounded-xl bg-slate-900/80 border border-white/10 px-3 py-2">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
                          Animated posts
                        </p>
                        <p className="mt-1 text-emerald-300 font-semibold">
                          250+{" "}
                          <span className="text-slate-400 font-normal">
                            delivered
                          </span>
                        </p>
                      </div>
                      <div className="rounded-xl bg-slate-900/80 border border-white/10 px-3 py-2">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
                          Logo stings
                        </p>
                        <p className="mt-1 text-emerald-300 font-semibold">
                          40+{" "}
                          <span className="text-slate-400 font-normal">
                            brands
                          </span>
                        </p>
                      </div>
                      <div className="rounded-xl bg-slate-900/80 border border-white/10 px-3 py-2">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
                          Avg. turnaround
                        </p>
                        <p className="mt-1 text-emerald-300 font-semibold">
                          3–5{" "}
                          <span className="text-slate-400 font-normal">
                            days
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* SERVICES GRID */}
          <section
            id="animation-services"
            className="mt-14 border-t border-white/10 bg-slate-950/60"
          >
            <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-12">
              <motion.div
                variants={sectionFade}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-10"
              >
                <p className="text-xs uppercase tracking-[0.32em] text-emerald-300/80 mb-2">
                  Animation Services
                </p>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
                  Motion for every{" "}
                  <span className="text-emerald-300">brand touchpoint.</span>
                </h2>
                <p className="mt-3 max-w-2xl mx-auto text-sm text-slate-400">
                  We design motion that fits your campaigns, platforms and
                  brand personality — not just generic templates.
                </p>
              </motion.div>

              <div className="grid gap-6 md:grid-cols-3">
                {[
                  {
                    title: "Social Media Loops",
                    desc: "Short, loop-friendly animations for reels, stories and feed posts that feel alive on scroll.",
                    tag: "Instagram • Facebook • Reels",
                  },
                  {
                    title: "Logo & Brand Animations",
                    desc: "Logo reveals, animated icons, lower thirds and brand elements you can reuse everywhere.",
                    tag: "Logo stings • Brand kits",
                  },
                  {
                    title: "Product & Packaging Motion",
                    desc: "Animated mockups of your packaging, menus or posters to showcase real-life usage.",
                    tag: "Mockups • Showreels",
                  },
                  {
                    title: "Ad-Ready Creatives",
                    desc: "Motion creatives designed for performance campaigns with clear messaging & CTA focus.",
                    tag: "Meta • Google • YouTube",
                  },
                  {
                    title: "Explainer Snippets",
                    desc: "Short explainer-style motion snippets to break down offers, menus or key benefits.",
                    tag: "Micro explainers",
                  },
                  {
                    title: "Custom Requests",
                    desc: "Have an idea in mind? We’ll adapt styleframes and timing to match your brand exactly.",
                    tag: "Custom briefs",
                  },
                ].map((card, i) => (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ delay: i * 0.05, duration: 0.45 }}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.75)] hover:border-emerald-400/50"
                  >
                    <div className="pointer-events-none absolute -top-10 right-[-40px] h-28 w-28 rounded-full bg-emerald-400/10 blur-2xl opacity-0 group-hover:opacity-100 transition" />
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm md:text-base font-semibold text-slate-50">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-xs md:text-sm text-slate-400">
                          {card.desc}
                        </p>
                      </div>
                      <motion.div
                        animate={{ rotate: [0, 8, 0] }}
                        transition={{
                          repeat: Infinity,
                          duration: 6,
                          ease: "easeInOut",
                          delay: i * 0.2,
                        }}
                        className="h-9 w-9 rounded-2xl border border-emerald-400/50 bg-slate-950/80 flex items-center justify-center text-emerald-300 text-lg"
                      >
                        ✦
                      </motion.div>
                    </div>
                    <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-emerald-300/80">
                      {card.tag}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* PROCESS */}
          <section
            id="animation-process"
            className="mt-4 border-t border-white/10 bg-slate-950"
          >
            <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-12">
              <motion.div
                variants={sectionFade}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-10"
              >
                <p className="text-xs uppercase tracking-[0.32em] text-emerald-300/80 mb-2">
                  How We Work
                </p>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
                  Clean process,{" "}
                  <span className="text-emerald-300">
                    no over-complication.
                  </span>
                </h2>
              </motion.div>

              <div className="grid gap-6 md:grid-cols-4 text-sm">
                {[
                  {
                    step: "01",
                    title: "Brief & Brand Assets",
                    text: "We understand your goals, brand tone and where the animation will live.",
                  },
                  {
                    step: "02",
                    title: "Concept & Styleframes",
                    text: "We share reference directions and still frames before animating.",
                  },
                  {
                    step: "03",
                    title: "Animation & Review",
                    text: "We bring motion to life, share previews and refine based on feedback.",
                  },
                  {
                    step: "04",
                    title: "Export & Handover",
                    text: "Final exports in platform-specific ratios & formats ready to post.",
                  },
                ].map((s, i) => (
                  <motion.div
                    key={s.step}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ delay: i * 0.05, duration: 0.45 }}
                    className="relative rounded-2xl border border-white/10 bg-slate-900/70 p-4"
                  >
                    <span className="text-xs font-mono text-emerald-300/90">
                      {s.step}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-slate-50">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-400">{s.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="mt-4">
            <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8">
              <motion.div
                variants={sectionFade}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="relative overflow-hidden rounded-3xl border border-emerald-400/40 bg-gradient-to-r from-emerald-500/15 via-slate-950 to-slate-950 px-6 py-8 md:px-10 md:py-9 shadow-[0_22px_60px_rgba(16,185,129,0.35)]"
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-400/15 blur-3xl" />
                <div className="absolute -left-16 bottom-0 h-32 w-32 rounded-full border border-emerald-300/40 opacity-50" />

                <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.32em] text-emerald-200/90 mb-2">
                      Ready to animate your brand?
                    </p>
                    <h3 className="text-xl md:text-2xl font-semibold text-slate-50">
                      Let&apos;s turn your static designs into scroll-stopping
                      motion.
                    </h3>
                    <p className="mt-2 text-sm text-emerald-50/90 max-w-md">
                      Share your brand kit, references and ideal platforms –
                      we’ll suggest animation directions that match your goals.
                    </p>
                  </div>

                  <a
                    href="#contact"
                    className="btn-premium inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-slate-100"
                  >
                    Talk about an animation project
                    <span className="text-lg">✉</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default AnimationsPage;
