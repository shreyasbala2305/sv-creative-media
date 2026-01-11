// "use client";
// import { motion } from "@/lib/motion";
// import { form } from "framer-motion/m";
// import router from "next/router";
// import { useState } from "react";

// export default function Contact() {
// const [honeytrap, setHoneytrap] = useState("");
// const handleSubmit = async (e: React.FormEvent) => {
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


//   return (
//     <section
//       id="contact"
//       className="relative py-24 bg-cover bg-center bg-fixed"
//       style={{ backgroundImage: "url('/assets/images/cta.jpg')" }}
//     >
//       <div className="absolute inset-0 bg-black/70" />

//       <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//           className="text-4xl font-bold text-white text-center mb-12"
//         >
//           Let’s Work <span className="text-[#1DE28F]">Together</span>
//         </motion.h2>

//         <div className="grid md:grid-cols-2 gap-12 items-center">
//           {/* LEFT INFO */}
//           <motion.div
//             initial={{ opacity: 0, x: -40 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7 }}
//             viewport={{ once: true }}
//             className="text-white space-y-6"
//           >
//             <h3 className="text-3xl font-semibold leading-snug">
//               Ready to grow your brand with{" "}
//               <span className="text-[#1DE28F]">SV Creative Media?</span>
//             </h3>

//             <p className="text-gray-300 leading-relaxed">
//               We help businesses elevate their online presence through design,
//               branding, and strategic digital solutions.
//             </p>

//             <div className="space-y-4">
//               <p>
//                 <strong>Email:</strong>{" "}
//                 <a href="mailto:svcreativemedia@gmail.com" className="hover:text-[#1DE28F]">
//                   svcreativemedia@gmail.com
//                 </a>
//               </p>
//               <p>
//                 <strong>Phone:</strong>{" "}
//                 <a href="tel:+917387454969" className="hover:text-[#1DE28F]">
//                   +91 73874 54969
//                 </a>
//               </p>
//               <p><strong>Location:</strong> Pune, Maharashtra</p>
//             </div>
//           </motion.div>

//           {/* FORM */}
//           <motion.form
//             onSubmit={handleSubmit}
//             initial={{ opacity: 0, x: 40 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7 }}
//             viewport={{ once: true }}
//             className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-lg border border-white/10"
//           >
//             {/* Honeypot - Bot Trap */}
//             <input
//               type="text"
//               name="honeytrap"
//               value={honeytrap}
//               onChange={(e) => setHoneytrap(e.target.value)}
//               className="hidden"
//               autoComplete="off"
//             />
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="text-white text-sm">Name</label>
//                 <input
//                   className="w-full mt-1 px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-[#1DE28F] outline-none transition"
//                 />
//               </div>

//               <div>
//                 <label className="text-white text-sm">Email</label>
//                 <input
//                   className="w-full mt-1 px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-[#1DE28F] outline-none transition"
//                 />
//               </div>
//             </div>

//             <div className="mt-6">
//               <label className="text-white text-sm">Message</label>
//               <textarea
//                 rows={4}
//                 className="w-full mt-1 px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-[#1DE28F] outline-none transition"
//               />
//             </div>

//             <motion.button
//               whileHover={{ scale: 1.04 }}
//               whileTap={{ scale: 0.98 }}
//               className="mt-6 w-full py-3 rounded-lg bg-gradient-to-r from-[#1DE28F] to-[#0da764] text-black font-semibold shadow-xl"
//             >
//               Send Message
//             </motion.button>
//           </motion.form>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";
import { motion } from "@/lib/motion";
import router from "next/router";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    honeytrap: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.honeytrap.trim() !== "") return;

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.success) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "home_contact_form_submit",
      });

      router.push("/thank-you");
    } else {
      alert(data.message);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/assets/images/cta.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-white text-center mb-12"
        >
          Let’s Work <span className="text-[#1DE28F]">Together</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-white space-y-6"
          >
            <h3 className="text-3xl font-semibold leading-snug">
              Ready to grow your brand with{" "}
              <span className="text-[#1DE28F]">SV Creative Media?</span>
            </h3>

            <p className="text-gray-300 leading-relaxed">
              We help businesses elevate their online presence through
              branding & design.
            </p>

            <div className="space-y-4">
              <p>
                <strong>Email:</strong>{" "}
                <a href="mailto:svcreativemedia@gmail.com" className="hover:text-[#1DE28F]">
                  svcreativemedia@gmail.com
                </a>
              </p>
              <p>
                <strong>Phone:</strong>{" "}
                <a href="tel:+917387454969" className="hover:text-[#1DE28F]">
                  +91 73874 54969
                </a>
              </p>
              <p><strong>Location:</strong> Pune, Maharashtra</p>
            </div>
          </motion.div>

          {/* FORM */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-lg border border-white/10"
          >
            <input
              type="text"
              name="honeytrap"
              value={form.honeytrap}
              onChange={handleChange}
              className="hidden"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-white text-sm">Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-[#1DE28F]"
                  required
                />
              </div>

              <div>
                <label className="text-white text-sm">Email</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-[#1DE28F]"
                  required
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="text-white text-sm">Message</label>
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:border-[#1DE28F]"
                required
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 w-full py-3 rounded-lg bg-gradient-to-r from-[#1DE28F] to-[#0da764] text-black font-semibold shadow-xl"
            >
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
