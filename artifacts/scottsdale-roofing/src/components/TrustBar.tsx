import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Star, Award } from "lucide-react";

const trustItems = [
  {
    icon: ShieldCheck,
    label: "BBB",
    sublabel: "A+ Rating",
    description: "Better Business Bureau",
  },
  {
    icon: Star,
    label: "GAF",
    sublabel: "Master Elite",
    description: "Top 2% of Contractors",
  },
  {
    icon: Award,
    label: "Owens",
    sublabel: "Corning",
    description: "Preferred Contractor",
  },
];

export default function TrustBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-10 border-y border-[#B87333]/15 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "rgba(26,26,27,0.98)" }} />
      <div className="absolute inset-0 section-pattern opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 text-sm text-white/40 font-medium tracking-widest uppercase"
          >
            <span className="w-8 h-px bg-[#B87333]/40" />
            Trusted By Elite Homeowners
            <span className="w-8 h-px bg-[#B87333]/40" />
          </motion.div>

          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10">
            {trustItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="trust-logo flex items-center gap-3 px-5 py-3 rounded-2xl border border-white/8 hover:border-[#B87333]/30 transition-all duration-300 cursor-default group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#B87333]/10 transition-colors">
                  <item.icon className="w-5 h-5 text-white/40 group-hover:text-[#B87333] transition-colors" />
                </div>
                <div>
                  <div className="font-bold text-white/50 text-sm group-hover:text-white transition-colors leading-tight">
                    {item.label} <span className="text-[#B87333]/60 group-hover:text-[#B87333]">{item.sublabel}</span>
                  </div>
                  <div className="text-white/25 text-xs group-hover:text-white/50 transition-colors">{item.description}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-[#B87333]" />
            <span className="text-xs text-white/40 font-mono">Licensed AZROC #123456</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
