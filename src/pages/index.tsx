// pages/index.tsx
import type { NextPage } from "next";
import dynamic from "next/dynamic";
import Head from "next/head";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import BackToTopX from "@/components/BackToTopX";

// Lazy loaded components
const About = dynamic(() => import("@/components/About"), { ssr: false });
const Services = dynamic(() => import("@/components/Services"), { ssr: false });
const ClientsSlider = dynamic(() => import("@/components/ClientSlider"), { ssr: false });
const Cta = dynamic(() => import("@/components/Cta"), { ssr: false });
const Stats = dynamic(() => import("@/components/Stats"), { ssr: false });
const Portfolio = dynamic(() => import("@/components/Portfolio"), { ssr: false });
const Testimonials = dynamic(() => import("@/components/Testimonials"), { ssr: false });
const Contact = dynamic(() => import("@/components/Contact"), { ssr: false });

const SITE_URL = "https://svcreativemedia.com"; // change to your final domain
const OG_IMAGE = `${SITE_URL}/assets/images/seo/og_cover.svg`; // or any nice banner you have

const Home: NextPage = () => {
  const title = "SV Creative Media | Social Media & Branding Agency";
  const description =
    "SV Creative Media is a social media and branding agency helping businesses grow with strategic content, visuals, and digital marketing.";

  return (
    <>
      <Head>
        {/* BASIC SEO */}
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="SV Creative Media, social media agency, branding agency, design agency, digital marketing, graphic design, logo design, brochure design, menu design, packaging design"
        />
        <meta name="author" content="SV Creative Media" />
        <meta name="robots" content="index,follow" />

        {/* CANONICAL */}
        <link rel="canonical" href={SITE_URL} />

        {/* OPEN GRAPH (FACEBOOK / LINKEDIN / WHATSAPP) */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:site_name" content="SV Creative Media" />

        {/* TWITTER / X CARD */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={OG_IMAGE} />

        {/* FAVICON / TAB LOGO (you already asked for globe → logo) */}
        {/* <link rel="icon" href="/assets/images/logo/favicon-64x64.png" /> */}
        <link rel="icon" href="/assets/icons/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/assets/icons/site.webmanifest" />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/icons/favicon-16x16.png" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "SV Creative Media",
              url: SITE_URL,
              logo: `${SITE_URL}/assets/images/logo/Icon SV.png`,
              image: "/assets/images/og/schema-image.jpg",
              sameAs: [
                "https://www.instagram.com/svcreative_media/",
                "https://www.facebook.com/svcreativemedia",
              ],
              description:
                "SV Creative Media is a social media and branding agency helping businesses grow with strategic content, visuals, and digital marketing.",
              address: {
                "@type": "PostalAddress",
                addressCountry: "IN",
              },
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "customer service",
                  email: "svcreativemedia@gmail.com", // or your real mail
                  telephone: "+91 73874 54969",
                },
              ],
            }),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              url: SITE_URL,
              name: "SV Creative Media",
              potentialAction: {
                "@type": "SearchAction",
                target: `${SITE_URL}/search?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />

      </Head>

      <div className="min-h-screen bg-slate-950 text-white">
        <Navbar />

        <main>
          <Hero />
          <About />
          <ClientsSlider />
          <Services />
          <Cta />
          <Stats />
          <Portfolio />
          <Testimonials />
          <Contact />
        </main>
        <BackToTopX />
        <Footer />
      </div>
    </>
  );
};

export default Home;
