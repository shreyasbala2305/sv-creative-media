// app/layout.tsx
if (process.env.NODE_ENV === "production") {
  console.log = () => {};
  console.warn = () => {};
}

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "SV Creative Media | Social Media & Branding Agency",
  description:
    "SV Creative Media crafts social media creatives, branding, and marketing strategies that help your business grow digitally.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
