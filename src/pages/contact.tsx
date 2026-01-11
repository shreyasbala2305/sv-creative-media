// pages/contact.tsx
"use client";

import Head from "next/head";
import { motion } from "framer-motion";
import { ChangeEvent, useState } from "react";
import BackToHome from "@/components/BackToHome";
import Footer from "@/components/Footer";
import router from "next/router";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    honeytrap: ""
  });
  const [honeytrap, setHoneytrap] = useState("");
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

//   const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();

//   const res = await fetch("/api/contact", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ ...form, honeytrap }),
//   });
//   if (honeytrap.trim() !== "") {
//     console.warn("Spam bot detected — submission blocked.");
//     return;
//   }
//   if (res.ok) {
//     window.dataLayer.push({
//       event: "lead_form_submit",
//       name: form.name,
//     });
//     router.push("/thank-you");
//   }
// };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.success) {
      router.push("/thank-you");
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "contact_form_submit",
        form_name: "main_contact_form",
      });

    } else {
      alert(data.message);
    }
  };

  return (
    <>
      {/* ⭐ SEO */}
      <Head>
        <title>Contact Us | SV Creative Media</title>
        <meta
          name="description"
          content="Contact SV Creative Media for social media creatives, branding, logo design, brochure design, packaging, and complete digital marketing solutions."
        />

        <meta property="og:title" content="Contact SV Creative Media" />
        <meta
          property="og:description"
          content="Get in touch for creative solutions that elevate your brand presence."
        />
        {/* <meta property="og:image" content="/assets/images/seo/og-contact.png" /> */}
        <meta property="og:image" content="/assets/images/seo/og_cover.svg" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://svcreativemedia.com/contact" />
        <link rel="icon" href="/assets/icons/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/assets/icons/site.webmanifest" />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/icons/favicon-16x16.png" />

        {/* Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "SV Creative Media",
              url: "https://svcreativemedia.com/contact",
              logo: `https://svcreativemedia.com/assets/images/logo/Icon SV.png`,
              image: "/assets/images/og/schema-image.jpg",
              email: "svcreativemedia@gmail.com",
              telephone: "+91 73874 54969",
              address: {
                "@type": "PostalAddress",
                addressCountry: "IN",
                addressRegion: "Maharashtra",
              },
            }),
          }}
        />
      </Head>

      <BackToHome />

      <section className="min-h-screen bg-slate-950 text-slate-50 pt-28 pb-20 relative overflow-hidden">
        {/* Glow BG */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.18),transparent_70%)] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 relative">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h1 className="text-4xl md:text-5xl font-bold">
              Contact <span className="text-emerald-300">Us</span>
            </h1>
            <p className="mt-3 text-slate-400 max-w-xl mx-auto">
              Have a project for us? Want to boost your branding & digital
              presence? We’re here to help.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* -------- LEFT SIDE CARDS -------- */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* EMAIL */}
              <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/10 shadow-lg hover:border-emerald-400/40 transition-all">
                <h3 className="text-lg font-semibold text-emerald-300">Email</h3>

                {/* Clickable email (does NOT show in URL bar) */}
                <a
                  href="mailto:svcreativemedia@gmail.com"
                  className="text-slate-300 mt-1 block hover:text-emerald-300 transition"
                >
                  svcreativemedia@gmail.com
                </a>
              </div>

              {/* PHONE */}
              <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/10 shadow-lg hover:border-emerald-400/40 transition-all">
                <h3 className="text-lg font-semibold text-emerald-300">Phone</h3>

                {/* Clickable phone */}
                <a
                  href="tel:+917387454969"
                  className="text-slate-300 mt-1 block hover:text-emerald-300 transition"
                >
                  +91 73874 54969
                </a>
              </div>

              {/* LOCATION */}
              <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/10 shadow-lg hover:border-emerald-400/40 transition-all">
                <h3 className="text-lg font-semibold text-emerald-300">
                  Location
                </h3>
                <p className="text-slate-300 mt-1">Maharashtra, India</p>
              </div>
            </motion.div>

            {/* -------- RIGHT SIDE FORM -------- */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="p-6 md:p-10 rounded-3xl bg-slate-900/60 border border-white/10 shadow-xl backdrop-blur"
            >
              {/* HONEYPOT FIELD — invisible to humans */}
              <input
                type="text"
                name="honeytrap"
                value={form.honeytrap}
                onChange={handleChange}
                className="hidden"
                autoComplete="off"
              />


              {/* NAME */}
              <div className="mb-5">
                <label className="block text-sm mb-1 text-slate-300">
                  Name
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-white/10 text-slate-100 outline-none focus:border-emerald-400 focus:ring-emerald-300/20 transition"
                />
              </div>

              {/* EMAIL */}
              <div className="mb-5">
                <label className="block text-sm mb-1 text-slate-300">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-white/10 text-slate-100 outline-none focus:border-emerald-400 focus:ring-emerald-300/20 transition"
                />
              </div>

              {/* MESSAGE */}
              <div className="mb-6">
                <label className="block text-sm mb-1 text-slate-300">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-white/10 text-slate-100 outline-none focus:border-emerald-400 focus:ring-emerald-300/20 transition resize-none"
                />
              </div>

              {/* BUTTON */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 rounded-xl bg-emerald-500 text-black font-semibold shadow-lg shadow-emerald-500/40 hover:bg-emerald-400 transition"
              >
                Send Message
              </motion.button>
            </motion.form>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
