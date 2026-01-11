// pages/thank-you.tsx
"use client";

import Head from "next/head";
import Link from "next/link";
import { motion } from "@/lib/motion";

export default function ThankYou() {
  return (
    <>
      <Head>
        <title>Thank You | SV Creative Media</title>
        <meta
          name="description"
          content="Thank you for contacting SV Creative Media. We’ve received your message and will get back to you shortly."
        />
        <meta name="robots" content="noindex,follow" />
        <link rel="icon" href="/assets/icons/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/assets/icons/site.webmanifest" />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/icons/favicon-16x16.png" />
      </Head>

      <section className="relative min-h-screen flex items-center justify-center bg-slate-950 text-white overflow-hidden px-6">

        {/* Soft brand glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-400/20 blur-[140px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-teal-500/10 blur-[120px]" />
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-xl text-center"
        >
          <span className="inline-block mb-4 text-xs tracking-[0.3em] uppercase text-emerald-300">
            Message Received
          </span>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Thank You<span className="text-emerald-300">.</span>
          </h1>

          <p className="mt-5 text-slate-300 text-base md:text-lg">
            We’ve received your message and our team will reach out to you shortly.
            Meanwhile, feel free to explore our creative work.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="rounded-full px-6 py-3 bg-emerald-400 text-black font-semibold transition hover:bg-emerald-300"
            >
              Back to Home
            </Link>

            <Link
              href="/portfolio"
              className="rounded-full px-6 py-3 border border-white/20 text-white backdrop-blur transition hover:border-emerald-300/60 hover:text-emerald-300"
            >
              View Portfolio
            </Link>

            <a
              href="https://wa.me/917387454969"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-6 py-3 border border-emerald-400/40 text-emerald-300 transition hover:bg-emerald-400/10"
            >
              WhatsApp Us
            </a>
          </div>

          {/* Calm footer note */}
          <p className="mt-10 text-xs text-slate-500">
            SV Creative Media • Branding • Design • Digital
          </p>
        </motion.div>
      </section>
    </>
  );
}
