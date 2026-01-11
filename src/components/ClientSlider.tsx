// components/ClientsSlider.tsx
"use client";

import Image from "next/image";

export default function ClientsSlider() {
  const logos = [
    "Kids care.svg", "Little Espc.svg", "Medical testing.svg",
    "Nananani care logo size.svg", "RACE logo.svg",
    "SAFAL Academy.svg", "SBS.svg", "Scube.svg",
    "The fite.svg", "Vyanjan resto.svg", "Agnihotri Cllg.svg",
    "Baid.svg", "Bhhagbhat.svg", "BKC.svg",
    "Fashion park.svg", "Flora.svg", "Highview.svg",
    "iLAC.svg", "Jharna resort.svg", "Juuglbandi logo.svg"
  ];

  return (
    <section className="py-16 bg-white">
      <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-black">
        Our Clients
      </h2>

      <div className="relative w-full overflow-hidden">
        <div className="marquee-track flex items-center whitespace-nowrap">
          {logos.map((logo, i) => (
            <div
              key={`${logo}-${i}`}
              className="relative inline-flex items-center justify-center
                         mx-3 md:mx-6
                         w-32 h-14 md:w-48 md:h-24"
            >
              <Image
                src={`/assets/images/clients/${logo}`}
                alt={logo.replace(".svg", "").replace(/-/g, " ")}
                loading="lazy"
                width={200}
                height={120}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
