// pages/services.tsx
import type { NextPage } from "next";
import Head from "next/head";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { RiBrushLine, RiInstagramFill, RiStore2Line, RiLayoutMasonryFill, RiShieldCheckLine, RiGlobalLine } from "react-icons/ri";
import { JSX } from "react/jsx-runtime";
import FAQ from "@/components/FAQ";
import BackToHome from "@/components/BackToHome";
import BackToTopX from "@/components/BackToTopX";

type Service = {
  id: string;
  label: string;
  title: string;
  description: string;
  points: string[];
  badge?: string;
  icon: JSX.Element;
};

const services: Service[] = [
  {
    id: "social-media",
    label: "Social Media Management",
    title: "Strategic content for Instagram & beyond.",
    description:
      "From calendar planning to captions, designs and posting — we manage your day-to-day social presence so you can focus on your business.",
    points: [
      "Monthly content calendar",
      "Post + story + reel creatives",
      "Brand-consistent copywriting",
      "Insights & performance review",
    ],
    badge: "Most booked",
    icon: <RiInstagramFill className="h-7 w-7 text-emerald-300" />,
  },
  {
    id: "branding-logo",
    label: "Branding & Logo Design",
    title: "Identity that your audience remembers.",
    description:
      "Logo, color system, fonts and visual language designed to make your brand stand out across social media, print and digital.",
    points: [
      "Logo concepts & refinements",
      "Brand colors & typography",
      "Social avatar & cover designs",
      "Brand usage guidelines",
    ],
    icon: <RiBrushLine className="h-7 w-7 text-sky-300" />,
  },
  {
    id: "graphic-design",
    label: "Graphic Design",
    title: "Daily creatives that look premium.",
    description:
      "Posts, banners, highlight covers, flyers, standees and more — all in your brand voice and visual style.",
    points: [
      "Campaign posts & offers",
      "Event & announcement designs",
      "Static + carousel creatives",
      "Ad creative variations",
    ],
    icon: <RiLayoutMasonryFill className="h-7 w-7 text-fuchsia-300" />,
  },
  {
    id: "menu-design",
    label: "Menu & F&B Design",
    title: "Menus that sell your best items first.",
    description:
      "Clean, appetising menu layouts for restaurants, cafés and bars that highlight hero dishes and drive higher order value.",
    points: [
      "Print-ready menu designs",
      "Table tent & in-store creatives",
      "Promotional combos & offers",
      "Digital menu for social media",
    ],
    icon: <RiStore2Line className="h-7 w-7 text-amber-300" />,
  },
  {
    id: "packaging",
    label: "Packaging & Labels",
    title: "Packaging that feels as good as the product.",
    description:
      "Box, label and sleeve designs that build trust, look premium on shelves and stay consistent with your brand.",
    points: [
      "Box & label layouts",
      "Print production-ready files",
      "Barcode & information placements",
      "Multiple size adaptations",
    ],
    icon: <RiShieldCheckLine className="h-7 w-7 text-emerald-300" />,
  },
  {
    id: "web-design",
    label: "Landing Pages & Web Banners",
    title: "Clean, focused landing pages & banners.",
    description:
      "Conversion-friendly single-page sites and web banners that match your social media and brand identity.",
    points: [
      "Landing page structure",
      "Hero + service section design",
      "CTA-focused layout",
      "Responsive-first approach",
    ],
    icon: <RiGlobalLine className="h-7 w-7 text-sky-300" />,
  },
];

const ServicesPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Services | SV Creative Media – Branding, Design & Social Media Solutions</title>

        <meta
          name="description"
          content="Explore our services: branding, logo design, social media management, packaging design, brochures, menus, advertising creatives, and professional marketing solutions for businesses."
        />

        <link rel="icon" href="/assets/icons/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/assets/icons/site.webmanifest" />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/icons/favicon-16x16.png" />

        <link rel="canonical" href="https://svcreativemedia.com/services" />

        {/* Open Graph */}
        <meta property="og:title" content="Services | SV Creative Media" />
        <meta
          property="og:description"
          content="We offer branding, design, social media, packaging, advertising and marketing services tailored for business growth."
        />
        <meta property="og:image" content="/assets/images/seo/og_cover.svg" />
        <meta property="og:type" content="website" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Services | SV Creative Media" />
        <meta
          name="twitter:description"
          content="Professional design and branding services including logos, packaging, ads, social media creatives, menus & more."
        />
        {/* <meta name="twitter:image" content="/assets/images/seo/og-banner-services.jpg" /> */}
        <meta name="twitter:image" content="/assets/images/seo/og_cover.svg" />

        {/* Additional SEO */}
        <meta name="keywords" content="branding services, design services, social media management, Indian creative agency, marketing solutions, packaging design, logo design, menu design, brochure design" />
        <meta name="robots" content="index,follow" />

        {/* Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "SV Creative Media",
              url: "https://svcreativemedia.com/services",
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

      <div className="min-h-screen bg-slate-950 text-slate-50">
        <Navbar />

        <main className="pt-24 pb-16">
          {/* HERO */}
          <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(29,226,143,0.22),transparent_60%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.18),transparent_60%)]" />

            <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-10 md:px-6 md:pt-16">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.27em] text-emerald-300">
                    Our Services
                  </p>
                  <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                    Everything your{" "}
                    <span className="text-emerald-300">brand</span> needs to
                    show up better online.
                  </h1>
                  <p className="mt-3 max-w-xl text-sm text-slate-300 md:text-[15px]">
                    From daily social media creatives to complete brand
                    identities and packaging, we help you build a consistent,
                    professional presence across every touchpoint.
                  </p>
                </div>

                <div className="grid gap-3 text-xs text-slate-200 md:text-[13px]">
                  <div className="flex items-center gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2">
                    <span className="text-emerald-300">✓</span>
                    <span>Custom plans for each business</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-sky-400/20 bg-slate-900/80 px-4 py-2">
                    <span className="text-sky-300">✓</span>
                    <span>Focus on long-term brand building</span>
                  </div>
                </div>
              </motion.div>
              {/* INTERNAL LINK SEO BOOSTER */}
              <p className="mt-4 text-center max-w-2xl mx-auto text-slate-400 text-sm">
                Want to know more about who we are? Visit our{" "}
                <a href="/about" className="text-emerald-300 hover:underline">
                  About page
                </a>{" "}
                or explore{" "}
                <a href="/portfolio" className="text-emerald-300 hover:underline">
                  our creative work
                </a>
                .
              </p>
            </div>
          </section>

          {/* MAIN SERVICE GRID – B1 */}
          <section className="relative py-16">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(15,118,110,0.28),transparent_60%)] opacity-60" />

            <div className="relative mx-auto max-w-6xl px-4 md:px-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="mb-10 text-center"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
                  What we do
                </p>
                <h2 className="mt-3 text-2xl font-semibold md:text-3xl">
                  A focused service stack built for content-first brands.
                </h2>
                <p className="mt-3 max-w-2xl mx-auto text-sm text-slate-300">
                  Whether you&apos;re a café launching on Instagram or an
                  established brand refreshing your identity, our services are
                  designed to meet you where you are.
                </p>
              </motion.div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service, idx) => (
                  <motion.article
                    key={service.id}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-[0_18px_40px_rgba(0,0,0,0.75)]"
                  >
                    {/* Glow */}
                    <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.28),transparent_65%)]" />

                    <div className="relative mb-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black/40 border border-white/10">
                          {service.icon}
                        </div>
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.25em] text-slate-400">
                            {service.label}
                          </p>
                        </div>
                      </div>
                      {service.badge && (
                        <span className="rounded-full border border-emerald-400/40 bg-emerald-900/10 px-4 py-1 text-[10px] text-emerald-200">
                          {service.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="relative text-sm font-semibold text-slate-50 md:text-[15px]">
                      {service.title}
                    </h3>
                    <p className="relative mt-3 text-[13px] leading-relaxed text-slate-300">
                      {service.description}
                    </p>

                    <ul className="relative mt-4 space-y-1.5 text-[12px] text-slate-200">
                      {service.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-emerald-300/80" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* HOW WE WORK – C1 */}
          <section className="border-y border-white/10 bg-slate-900/70 py-16">
            <div className="mx-auto max-w-6xl px-4 md:px-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="mb-10 text-center"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
                  How we work
                </p>
                <h2 className="mt-3 text-2xl font-semibold md:text-3xl">
                  A simple, collaborative process from idea to launch.
                </h2>
              </motion.div>

              <div className="grid gap-6 md:grid-cols-4">
                {[
                  {
                    step: "01",
                    title: "Discover",
                    copy: "We understand your brand, audience, competitors and what success means for you.",
                  },
                  {
                    step: "02",
                    title: "Direction",
                    copy: "We plan content themes, visual direction, formats and timelines tailored to your goals.",
                  },
                  {
                    step: "03",
                    title: "Design & Create",
                    copy: "We design and refine creatives, keeping you in the loop with previews and feedback.",
                  },
                  {
                    step: "04",
                    title: "Launch & Optimise",
                    copy: "Once live, we track performance and keep improving visuals and messaging.",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: idx * 0.07 }}
                    className="relative rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-[0_18px_40px_rgba(0,0,0,0.75)]"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-500">
                      Step {item.step}
                    </p>
                    <h3 className="mt-2 text-sm font-semibold text-slate-50">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13px] text-slate-300">
                      {item.copy}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* WHY BRANDS CHOOSE US – S2 */}
          <section className="relative py-14">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),transparent_60%)]" />
            <div className="relative mx-auto max-w-6xl px-4 md:px-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="mb-8 text-center"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
                  Why brands choose SV Creative Media
                </p>
                <h2 className="mt-3 text-2xl font-semibold md:text-3xl">
                  Design that&apos;s beautiful, but also practical.
                </h2>
              </motion.div>

              <div className="grid gap-6 md:grid-cols-3">
                {[
                  {
                    title: "Real-business understanding",
                    copy: "We don’t just design; we ask about your offers, margins, seasonality and goals so the creatives push the right products.",
                  },
                  {
                    title: "Consistent, on-time delivery",
                    copy: "Calendars are planned in advance so your feeds never go silent and campaigns go live when they should.",
                  },
                  {
                    title: "One team for multiple needs",
                    copy: "From social media to print, menus, packaging and basic web creatives – you work with one team that knows your brand.",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-[0_18px_40px_rgba(0,0,0,0.8)]"
                  >
                    <h3 className="text-sm font-semibold text-slate-50">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[13px] text-slate-300">
                      {item.copy}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
          <FAQ />
        </main>
        <BackToTopX />
        <Footer />
      </div>
    </>
  );
};

export default ServicesPage;
