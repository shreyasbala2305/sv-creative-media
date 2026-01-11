"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "@/lib/motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const testimonials = [
  {
    quote:
      "Our experience with this Agency has been nothing short of exceptional! Their expertise & creative designs with social media strategy have significantly boosted our institute's online presence. Our courses are reaching a wider audience, thanks to their targeted campaigns and engaging content. Highly recommended! ",
    name: "Meher Tundulwar",
    role: "Director, RACE Pharma Training Institute",
  },
  {
    quote:
      "We're beyond impressed with the results they delivered for our cosmetic brand! Their deep understanding of our brand identity and market trends has translated into impactful social media campaigns that have garnered widespread attention. Thanks to their efforts.",
    name: "Shivani Jaiswal",
    role: "Founder, iLAC Naturals",
  },
  {
    quote:
      "We're thrilled to have partnered with Creative Freelancer Digital Services as their new mane SV Creative Media  to promote our Ayurveda products. Their dedication to understanding our brand values and consumer preferences sets them apart. They've seamlessly integrated our message into compelling content that resonates with our audience.",
    name: "Pradip Dixit",
    role: "CEO, Vag Bhatta Ayurveda",
  },
  {
    quote:
      "Clear communication since day 0 with SV Creative Media, prompt delivery, and very helpful they understand the requirements & analysis properly and create beautiful designs that help to build the brand up.",
    name: "Bhalla Kanksha",
    role: "Fruit on Wheel",
  },
  {
    quote:
      "We are pleased with the partnership we've had with Creative Freelancer for the past three years! Their passion for our restaurant's brand and their innovative approach to digital marketing have been instrumental in our growth. From managing our social media channels to executing targeted ad campaigns, they've gone above and beyond to ensure our message reaches the right audience",
    name: "Sachin Pawade",
    role: "Owner, S'Cube Restaurant",
  },
  {
    quote:
      "We're thrilled to have partnered with Creative Freelancer Digital Services as their new mane SV Creative Media  to promote our Ayurveda products. Their dedication to understanding our brand values and consumer preferences sets them apart. They've seamlessly integrated our message into compelling content that resonates with our audience.",
    name: "Pradip Dixit",
    role: "CEO, Vag Bhatta Ayurveda",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setIndex((index - 1 + testimonials.length) % testimonials.length);
  };

  const nextSlide = () => {
    setIndex((index + 1) % testimonials.length);
  };

  return (
    <section className="py-24 bg-white text-black">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-16">What Our Clients Say</h2>

        <div className="relative w-full flex justify-center items-center">

          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="absolute left-4 md:left-10 text-gray-600 hover:text-black transition"
          >
            <FiChevronLeft size={40} />
          </button>

          {/* Slide Content */}
          <div className="w-full max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="bg-gray-100 shadow-xl p-10 rounded-2xl"
              >
                <p className="text-lg italic text-gray-700 mb-6">
                  “{testimonials[index].quote}”
                </p>
                <h3 className="text-xl font-semibold">
                  {testimonials[index].name}
                </h3>
                <p className="text-gray-500 text-sm">
                  {testimonials[index].role}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="absolute right-4 md:right-10 text-gray-600 hover:text-black transition"
          >
            <FiChevronRight size={40} />
          </button>
        </div>

        {/* Slider dots */}
        <div className="flex justify-center mt-8 gap-3">
          {testimonials.map((_, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className={`h-3 w-3 rounded-full cursor-pointer transition-all ${
                i === index ? "bg-black scale-125" : "bg-gray-400"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
}
