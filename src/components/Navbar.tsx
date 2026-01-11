"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "@/lib/motion";
import { RiMenu3Line, RiCloseLine } from "react-icons/ri";
import { useRouter } from "next/router";
import { smoothScrollTo } from "@/utils/scrollTo";

export default function PremiumNavbar() {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);
  const router = useRouter();

  // Shrink on scroll
  useEffect(() => {
    const handler = () => setScroll(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNavClick = async (id: string, href: string) => {
    setOpen(false);

    if (router.pathname === "/") {
      // Smooth scroll on homepage
      smoothScrollTo(id);
    } else {
      // Navigate home then scroll
      await router.push("/");
      setTimeout(() => smoothScrollTo(id), 350);
    }
  };

  const navItems = [
    { name: "Home", id: "hero", scrollId: "hero" },
    { name: "About", id: "about", scrollId: "about" },
    { name: "Services", id: "services", scrollId: "services" },
    { name: "Portfolio", id: "portfolio", scrollId: "portfolio" },
    { name: "Contact", id: "contact", scrollId: "contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300
          ${scroll ? "backdrop-blur-xl bg-[#0f1a24]/70 shadow-lg py-2" : "py-5"}
        `}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          
          {/* LOGO */}
          <motion.div animate={{ scale: scroll ? 0.9 : 1 }}>
            <Link href="/">
              <Image
                src="/assets/images/logo/SV Creative Media logo-2.svg"
                // src="/assets/images/logo/Logo_1.svg"
                width={165}
                height={50}
                sizes="120px"
                loading="eager"
                alt="SV Creative Media Logo"
                className="cursor-pointer"
              />
            </Link>
          </motion.div>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex gap-10 items-center">
            {navItems.map((item, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.07 }}
                onClick={() => handleNavClick(item.scrollId, item.id)}
                className="relative group cursor-pointer text-white text-sm"
              >
                {item.name}

                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#1DE28F] 
                  group-hover:w-full transition-all duration-300" />
              </motion.button>
            ))}
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white text-3xl"
          >
            {open ? <RiCloseLine /> : <RiMenu3Line />}
          </button>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#081118]/95 z-[90] flex flex-col justify-center items-center space-y-10"
          >
            {navItems.map((item, i) => (
              <motion.button
                key={i}
                onClick={() => handleNavClick(item.scrollId, item.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { delay: i * 0.1 } }}
                exit={{ opacity: 0 }}
                className="text-white text-2xl hover:text-[#1DE28F] tracking-wide"
              >
                {item.name}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
