"use client";

import Image from "next/image";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import { useRouter } from "next/router";
import Router from "next/router";
import { useCallback } from "react";

export default function Footer() {
  const year = new Date().getFullYear();
  const router = useRouter();

  const handleScrollTo = useCallback(
    (id: string) => {
      const scroll = () => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState({}, "", "/");
      };

      if (router.pathname === "/") scroll();
      else {
        const done = () => {
          scroll();
          Router.events.off("routeChangeComplete", done);
        };
        Router.events.on("routeChangeComplete", done);
        Router.push("/");
      }
    },
    [router.pathname]
  );

  return (
    <footer className="relative bg-slate-950 border-t border-white/5">
      {/* Subtle top glow */}
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 md:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

          {/* LEFT — BRAND CORE */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/assets/images/logo/Icon SV.png"
                alt="SV Creative Media"
                width={44}
                height={44}
                className="rounded-lg"
              />
              <div>
                <p className="text-xs tracking-[0.25em] uppercase text-emerald-300 font-semibold">
                  SV Creative Media
                </p>
                <p className="text-sm text-slate-200">
                  Branding & Social Studio
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              We design bold identities, social presence and visual stories
              for brands that want to stand out — not blend in.
            </p>

            <div className="flex gap-3 pt-2">
              <Social href="https://wa.me/917387454969"><FaWhatsapp /></Social>
              <Social href="https://www.instagram.com/svcreative_media/"><FaInstagram /></Social>
              <Social href="https://www.facebook.com/svcreativemedia"><FaFacebook /></Social>
              <Social href="https://www.linkedin.com/company/sv-creative-media"><FaLinkedin /></Social>
            </div>
          </div>

          {/* CENTER — NAV */}
          <div className="md:col-span-5 grid grid-cols-2 gap-6">
            <FooterBlock title="Navigate">
              <FooterLink onClick={() => handleScrollTo("hero")}>Home</FooterLink>
              <FooterLink onClick={() => handleScrollTo("about")}>About</FooterLink>
              <FooterLink onClick={() => handleScrollTo("services")}>Services</FooterLink>
              <FooterLink onClick={() => handleScrollTo("portfolio")}>Portfolio</FooterLink>
              <FooterLink onClick={() => handleScrollTo("contact")}>Contact</FooterLink>
            </FooterBlock>

            <FooterBlock title="Services">
              <p>Brand Identity</p>
              <p>Social Media Creatives</p>
              <p>Graphic Design</p>
              <p>Photography & Video</p>
            </FooterBlock>
          </div>

          {/* RIGHT — CTA */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-xs uppercase tracking-widest text-slate-400">
              Let’s collaborate
            </p>

            <p className="text-sm text-slate-300">
              Based in Maharashtra — working with brands across India.
            </p>

            <a
              href="https://wa.me/917387454969"
              target="_blank"
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-emerald-400 transition"
            >
              Start a Project →
            </a>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-8 pt-4 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <p>© {year} SV Creative Media</p>
          <p className="italic">Crafted with care for brands that want to stand out.</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- helpers ---------------- */

function Social({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="h-9 w-9 flex items-center justify-center rounded-full border border-white/10 text-slate-300 hover:text-emerald-300 hover:border-emerald-400/40 transition"
    >
      {children}
    </a>
  );
}

function FooterBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs uppercase tracking-widest text-slate-400">
        {title}
      </p>
      <div className="space-y-1 text-sm text-slate-300">
        {children}
      </div>
    </div>
  );
}

function FooterLink({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="block text-left hover:text-emerald-300 transition"
    >
      {children}
    </button>
  );
}
