import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, ClipboardList, HardHat, BadgeCheck } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Phone,
    title: "Free Consultation",
    description:
      "Call or submit your info online. A dedicated project specialist will reach you within 2 hours to discuss your project, timeline, and budget — zero pressure.",
    detail: "Available 24/7 for emergency calls",
  },
  {
    step: "02",
    icon: ClipboardList,
    title: "On-Site Inspection",
    description:
      "Our licensed project lead visits your property, performs a full roof assessment using thermal imaging, and delivers a detailed written estimate the same day.",
    detail: "Fully licensed, bonded & insured",
  },
  {
    step: "03",
    icon: HardHat,
    title: "Expert Installation",
    description:
      "Our own crews — never subcontractors — arrive on schedule with premium materials. You get daily progress updates and a dedicated project manager on call.",
    detail: "72-hour rapid response option available",
  },
  {
    step: "04",
    icon: BadgeCheck,
    title: "Final Walkthrough",
    description:
      "We do a complete post-installation walkthrough with you, document all work, file all permits, and hand over your warranty documentation on the spot.",
    detail: "Includes 50-year material + 10-year labor warranty",
  },
];

export default function ProcessSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: "rgba(26,26,27,0.98)" }} />
      <div className="absolute inset-0 section-pattern opacity-20" />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] opacity-5 blur-3xl rounded-full"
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
            Our Process
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Simple. Transparent.{" "}
            <span className="italic text-[#B87333]">Done Right.</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            From your first call to the final walkthrough, we keep you informed at every step.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line on desktop */}
          <div
            className="absolute top-12 left-[12.5%] right-[12.5%] h-px hidden lg:block"
            style={{ background: "linear-gradient(90deg, transparent 0%, rgba(184,115,51,0.3) 15%, rgba(184,115,51,0.3) 85%, transparent 100%)" }}
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.15 }}
              className="relative text-center group"
            >
              {/* Step icon circle */}
              <div className="relative inline-flex mb-6">
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center border-2 transition-all duration-400 group-hover:scale-105"
                  style={{
                    background: "rgba(26,26,27,0.9)",
                    borderColor: "rgba(184,115,51,0.3)",
                    boxShadow: "0 0 0 8px rgba(184,115,51,0.04)",
                  }}
                >
                  <step.icon className="w-8 h-8" style={{ color: "#B87333" }} />
                </div>
                <div
                  className="absolute -top-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white font-mono"
                  style={{ background: "#B87333" }}
                >
                  {step.step}
                </div>
              </div>

              <h3 className="font-serif text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4">{step.description}</p>
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{ background: "rgba(184,115,51,0.08)", border: "1px solid rgba(184,115,51,0.2)", color: "#B87333" }}
              >
                {step.detail}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
