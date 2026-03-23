import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long does a full tile roof restoration take in Scottsdale?",
    a: "Most single-family tile roof restorations take 3–7 business days depending on the size and complexity of your roof. We provide a precise schedule in writing before any work begins, and our project manager gives you daily updates so you're never left guessing.",
  },
  {
    q: "Do you handle the homeowner's insurance claim process?",
    a: "Yes — this is a major part of our service. We work directly with your insurance adjuster, provide detailed documentation of storm or hail damage, and advocate on your behalf to ensure you receive a fair settlement. Most of our monsoon damage repairs are covered substantially by insurance.",
  },
  {
    q: "What is SPF foam roofing and is it right for my Arizona home?",
    a: "Spray Polyurethane Foam (SPF) is an open-cell foam applied seamlessly across flat or low-slope roofs. It provides R-6.5 insulation value, is a completely waterproof monolithic barrier (no seams to leak), and our silicone topcoat reflects up to 85% of solar radiation — dramatically reducing cooling costs. It's the preferred system for flat-roof homes and commercial properties in the Valley.",
  },
  {
    q: "What financing options are available? Do you do a hard credit pull?",
    a: "We offer flexible financing from 24 to 120 months with rates starting at 3.9% APR. The application takes under 2 minutes and uses only a soft credit inquiry — meaning zero impact to your credit score. Most customers are pre-approved within minutes. You can estimate your payment using our calculator above.",
  },
  {
    q: "Are you licensed, bonded, and insured in Arizona?",
    a: "Yes. We hold Arizona Registrar of Contractors License #188504, carry $2M in general liability insurance, and all crew members are W-2 employees — never subcontractors. We pull all required permits and our work passes final city inspection before we consider any job complete.",
  },
  {
    q: "What warranty do you offer on completed roofing work?",
    a: "We offer a comprehensive warranty package: 50-year material warranty on Ludowici and Monier tile products, 10-year labor warranty on all installation work, and 15-year manufacturer warranty on SPF foam and silicone coatings. All warranty documentation is provided in writing at final walkthrough.",
  },
  {
    q: "How do I know if my roof was damaged during a monsoon?",
    a: "Common signs include missing or cracked tiles, water stains on interior ceilings, granule loss in your gutters (for shingle roofs), visible flashing separation around chimneys or skylights, or debris impact marks. If you're unsure, call us for a free emergency inspection — we can often be on-site within hours during active monsoon season.",
  },
];

function FAQItem({ faq, index, isInView }: { faq: typeof faqs[0]; index: number; isInView: boolean }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="border border-white/8 rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#B87333]/25"
      style={{ background: open ? "rgba(184,115,51,0.04)" : "rgba(47,47,49,0.3)" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left min-h-[60px]"
      >
        <span className={`font-semibold text-sm sm:text-base transition-colors duration-200 pr-4 ${open ? "text-white" : "text-white/75"}`}>
          {faq.q}
        </span>
        <span
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
          style={{
            background: open ? "#B87333" : "rgba(255,255,255,0.06)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <ChevronDown className="w-4 h-4 text-white" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="px-6 pb-5">
              <div className="w-8 h-px mb-4" style={{ background: "rgba(184,115,51,0.4)" }} />
              <p className="text-white/60 text-sm leading-relaxed">{faq.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: "rgba(26,26,27,0.97)" }} />
      <div className="absolute inset-0 section-pattern opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 items-start">
          {/* Left sticky heading */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-32"
          >
            <span className="text-[#B87333] text-sm font-semibold tracking-widest uppercase mb-3 block">
              FAQ
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-5">
              Common{" "}
              <span className="italic text-[#B87333]">Questions</span>
            </h2>
            <p className="text-white/50 text-base leading-relaxed mb-8">
              Everything you need to know before your first call. Still have questions?
            </p>
            <a
              href="tel:+14805550100"
              className="btn-copper inline-flex px-6 py-3 text-sm font-bold gap-2"
            >
              Talk to an Expert
            </a>
          </motion.div>

          {/* Right — accordion */}
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={faq.q} faq={faq} index={i} isInView={isInView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
