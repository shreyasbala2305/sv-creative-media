import Head from "next/head";
import Image from "next/image";
import { motion } from "framer-motion";
import BackToHome from "@/components/BackToHome";
import VisionMission from "@/components/about/VisionMission";
import Team from "@/components/about/Team";
import WhyChooseUs from "@/components/about/WhyChooseUs";
import CaseStudies from "@/components/about/CaseStudies";
import ValuesWheel from "@/components/about/ValueWheel";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import BackToTopX from "@/components/BackToTopX";

export default function About() {
  return (
    <>
    <BackToHome />
      <Head>
        <title>About Us | SV Creative Media – Branding, Social Media & Design Agency</title>

        <meta
            name="description"
            content="SV Creative Media is a creative branding and social media agency helping businesses grow through strategic design, content creation, advertising and brand development. Learn more about our mission, team, and expertise."
        />
        {/* <link rel="icon" href="/assets/images/logo/Icon SV.png" /> */}
        <link rel="icon" href="/assets/icons/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/assets/icons/site.webmanifest" />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/icons/favicon-16x16.png" />
        <link rel="canonical" href="https://svcreativemedia.com/about" />

        {/* Open Graph */}
        <meta property="og:title" content="About SV Creative Media" />
        <meta
            property="og:description"
            content="Discover who we are — a branding and creative design agency helping businesses stand out through strategy, visuals and digital storytelling."
        />
        {/* <meta property="og:image" content="/assets/images/og-banner-about.jpg" /> */}
        <meta property="og:image" content="/assets/images/seo/og_cover.svg" />
        <meta property="og:type" content="website" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About SV Creative Media" />
        <meta
            name="twitter:description"
            content="We help brands grow with creative design, content and digital strategy."
        />
        {/* <meta name="twitter:image" content="/assets/images/og-banner-about.jpg" /> */}
        <meta name="twitter:image" content="/assets/images/seo/og_cover.svg" />

        {/* Additional SEO */}
        <meta name="keywords" content="About SV Creative Media, creative agency, branding agency, design studio, marketing agency India, social media agency, digital design services" />
        <meta name="robots" content="index,follow" />

        {/* Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "SV Creative Media",
              url: "https://svcreativemedia.com/about",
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

      <main className="min-h-screen bg-slate-950 text-white pt-28">
        {/* HEADER */}
        <section className="relative px-6 md:px-12 max-w-6xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-4xl md:text-5xl font-bold"
          >
            About <span className="text-emerald-300">SV Creative Media</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mt-4 text-center max-w-2xl mx-auto text-slate-400"
          >
            We transform brands into experiences — through visuals, strategy,
            storytelling, and premium digital identity.
          </motion.p>
        </section>

        {/* ABOUT CONTENT */}
        <section className="relative mt-20 px-6 md:px-12 max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative h-[450px] rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_0_40px_rgba(0,0,0,0.38)]"
          >
            <Image
              src="/assets/images/about/about.jpg"
            //   src="/assets/images/logo/Icon SV.png"
              alt="About SV Creative Media"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* RIGHT TEXT */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h2 className="text-3xl font-semibold mb-4">
              Creative Minds, Strategic Vision
            </h2>

            <p className="text-slate-400 leading-relaxed mb-4">
              At SV Creative Media, we build brands that speak, visuals that sell,
              and content that inspires. With a deep understanding of audience
              psychology and current digital behavior, our team brings strategy
              and creativity under one roof.
            </p>

            <p className="max-w-xl text-sm text-slate-300 leading-relaxed mb-4">
            We create high-quality designs, engaging content and strong brand identities.
            Learn more about our{" "}
            <a href="/services" className="text-emerald-300 hover:underline">
                services
            </a>{" "}
            or explore our{" "}
            <a href="/portfolio" className="text-emerald-300 hover:underline">
                creative work
            </a>
            .
            </p>

            <p className="text-slate-400 leading-relaxed mb-4">
              We specialize in branding, social media, packaging, logo design,
              visual advertising, campaign creatives, menu designs, brochure
              layouts, and digital promotional identity.
            </p>

            <p className="text-slate-400 leading-relaxed">
              Every project is created with passion and purpose — whether it’s a
              startup or an established brand looking to scale.
            </p>

            <p className="text-slate-300 text-sm mt-4">
            Have a project in mind?{" "}
            <a href="/contact" className="text-emerald-300 hover:underline">
                Contact us today
            </a>{" "}
            and let’s build your brand identity together.
            </p>

          </motion.div>
        </section>

        {/* STATS */}
        <section className="mt-20 mb-28 px-6 md:px-12 max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            { num: "30+", label: "Brands Served" },
            { num: "160+", label: "Design Projects" },
            { num: "4+", label: "Years of Experience" },
            { num: "98%", label: "Client Satisfaction" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="text-center p-6 rounded-3xl bg-slate-900/50 border border-white/10 shadow-lg backdrop-blur-lg hover:bg-slate-900/70 transition"
            >
              <p className="text-4xl font-bold text-emerald-300">{stat.num}</p>
              <p className="mt-2 text-slate-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </section>
        <VisionMission />
        {/* <Team /> */}
        <WhyChooseUs />
        {/* <CaseStudies /> */}
        <ValuesWheel />
        <FAQ />
      </main>
      <BackToTopX />
      <Footer />
    </>
  );
}
