export default function FAQ() {
    return(
        <section className="py-16 border-t border-white/10 bg-slate-950">
            <div className="mx-auto max-w-4xl px-4 md:px-6">
                <h2 className="text-center text-2xl font-semibold mb-8 md:text-3xl text-white">
                Frequently Asked Questions
                </h2>

                <div className="space-y-4">
                {[
                    {
                    q: "What services does SV Creative Media provide?",
                    a: "We offer social media management, branding, logo design, brochure design, menu design, packaging, and creative content for businesses across multiple industries.",
                    },
                    {
                    q: "Do you offer monthly social media management?",
                    a: "Yes. Our monthly plans include content calendar, posts, stories, reels, branding elements, and analytics reporting.",
                    },
                    {
                    q: "Can I hire you only for branding or design?",
                    a: "Absolutely. You can hire us for standalone branding, logo, packaging, menu design or any creative requirement without a monthly plan.",
                    },
                    {
                    q: "How long does branding or logo design take?",
                    a: "Branding projects typically take 5–10 days depending on revisions and scope. Logo projects can be delivered in 2–5 days.",
                    },
                    {
                    q: "Do you provide content for different industries?",
                    a: "Yes. We work with restaurants & cafés, real estate, academies, healthcare, water parks, and many more niche sectors.",
                    },
                ].map((item, idx) => (
                    <div
                    key={idx}
                    className="rounded-2xl border border-white/10 bg-slate-900/70 p-5"
                    >
                    <h3 className="font-semibold text-slate-50 text-sm md:text-base">
                        {item.q}
                    </h3>
                    <p className=" mt-2 text-slate-300 text-sm">{item.a}</p>
                    </div>
                ))}
                </div>

                {/* Internal linking for SEO */}
                <div className="text-center mt-10 text-slate-400 text-sm">
                Looking for something else?{" "}
                <a href="/contact" className="text-emerald-300 hover:underline">
                    Contact us here
                </a>
                .
                </div>
            </div>
            </section>
    );
}