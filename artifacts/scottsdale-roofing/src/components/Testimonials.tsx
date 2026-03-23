import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Margaret & Tom Whitfield",
    location: "Paradise Valley, AZ",
    service: "Full Tile Roof Restoration",
    rating: 5,
    date: "October 2024",
    review:
      "After the July monsoons destroyed a third of our roof, I was panicking. Scottsdale Elite had a crew on-site within four hours. They tarped everything that night, completed the full tile restoration in under a week, and coordinated directly with our insurance adjuster. The finished roof looks better than when our home was built. Cannot recommend them highly enough.",
    initials: "MW",
    accent: "#B87333",
  },
  {
    name: "David Krishnamurthy",
    location: "Arcadia, Phoenix AZ",
    service: "SPF Foam Coating",
    rating: 5,
    date: "March 2025",
    review:
      "I have a large flat roof commercial property and was paying nearly $800/month in cooling costs. After Scottsdale Elite applied their SPF foam and silicone coating system, that dropped to under $480 within the first billing cycle. ROI was under 18 months. The crew was meticulous — every detail was handled perfectly. My project lead texted me daily updates with photos.",
    initials: "DK",
    accent: "#4ECDC4",
  },
  {
    name: "Sandra & Rick Olanrewaju",
    location: "North Scottsdale, AZ",
    service: "New Tile Installation + Financing",
    rating: 5,
    date: "January 2025",
    review:
      "We got five quotes. Scottsdale Elite wasn't the cheapest, but the difference in quality was immediately obvious. They walked us through every material choice, handled all the city permits, and the financing process was painless — we got approved on the spot with no hard credit pull. The 50-year tile warranty sealed the deal. Six months later, our roof still looks immaculate.",
    initials: "SO",
    accent: "#a78bfa",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #1A1A1B 0%, #201a14 50%, #1A1A1B 100%)" }}
      />
      <div className="absolute inset-0 section-pattern opacity-20" />
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] opacity-5 blur-3xl rounded-full"
        style={{ background: "#B87333" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-[#B87333] text-sm font-semibold tracking-widest uppercase mb-3 block">
            Verified Reviews
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            What Scottsdale Homeowners{" "}
            <span className="italic text-[#B87333]">Say.</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#B87333] text-[#B87333]" />
            ))}
            <span className="text-white/70 font-semibold ml-2">5.0</span>
            <span className="text-white/35 text-sm">· 400+ Google Reviews</span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 36 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="glass-card p-7 flex flex-col group hover:border-[#B87333]/40 transition-all duration-400 hover:-translate-y-1"
              style={{ borderRadius: "16px" }}
            >
              {/* Quote icon */}
              <div className="mb-5">
                <Quote className="w-7 h-7 opacity-30" style={{ color: review.accent }} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, si) => (
                  <Star key={si} className="w-4 h-4 fill-[#B87333] text-[#B87333]" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-white/65 text-sm leading-relaxed flex-1 mb-6">
                "{review.review}"
              </p>

              {/* Service tag */}
              <div
                className="inline-flex self-start mb-5 items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{
                  background: `${review.accent}12`,
                  border: `1px solid ${review.accent}25`,
                  color: review.accent,
                }}
              >
                {review.service}
              </div>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-5 border-t border-white/8">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${review.accent} 0%, ${review.accent}99 100%)` }}
                >
                  {review.initials}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{review.name}</div>
                  <div className="text-white/35 text-xs flex items-center gap-1.5">
                    <span>{review.location}</span>
                    <span>·</span>
                    <span>{review.date}</span>
                  </div>
                </div>
                <div className="ml-auto">
                  <div className="text-xs text-white/25 font-medium">Google</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-white/35 text-sm mb-4">Join 1,800+ satisfied Valley homeowners</p>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-copper px-8 py-3.5 font-bold text-sm gap-2"
          >
            Get Your Free Estimate Today
          </button>
        </motion.div>
      </div>
    </section>
  );
}
