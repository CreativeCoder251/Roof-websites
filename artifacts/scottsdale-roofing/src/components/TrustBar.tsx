import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Star, Award, BadgeCheck } from "lucide-react";

const trustItems = [
  {
    icon: ShieldCheck,
    label: "BBB",
    sublabel: "A+ Rating",
    description: "Better Business Bureau",
    colorClass: "text-blue-400",
    colorHex: "#60A5FA",
  },
  {
    icon: Star,
    label: "GAF",
    sublabel: "Master Elite",
    description: "Top 2% of Contractors",
    colorClass: "text-red-400",
    colorHex: "#F87171",
  },
  {
    icon: Award,
    label: "Owens",
    sublabel: "Corning",
    description: "Preferred Contractor",
    colorClass: "text-pink-400",
    colorHex: "#F472B6",
  },
  {
    icon: BadgeCheck,
    label: "5.0 ★",
    sublabel: "Google",
    description: "400+ Verified Reviews",
    colorClass: "text-yellow-400",
    colorHex: "#FACC15",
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
            className="flex items-center gap-2 text-sm text-white/35 font-medium tracking-widest uppercase shrink-0"
          >
            <span className="w-8 h-px bg-[#B87333]/40" />
            As Seen On
            <span className="w-8 h-px bg-[#B87333]/40" />
          </motion.div>

          <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-6">
            {trustItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group flex items-center gap-3 px-5 py-3.5 rounded-2xl border cursor-default transition-all duration-350"
                style={{
                  filter: "grayscale(100%) brightness(0.55)",
                  borderColor: "rgba(255,255,255,0.06)",
                  transition: "filter 0.45s ease, border-color 0.45s ease, transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.filter = "grayscale(0%) brightness(1)";
                  (e.currentTarget as HTMLElement).style.borderColor = `${item.colorHex}40`;
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px rgba(0,0,0,0.3)`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.filter = "grayscale(100%) brightness(0.55)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${item.colorHex}15`, border: `1px solid ${item.colorHex}20` }}
                >
                  <item.icon className="w-5 h-5" style={{ color: item.colorHex }} />
                </div>
                <div>
                  <div className="font-bold text-white text-sm leading-tight">
                    {item.label}{" "}
                    <span style={{ color: item.colorHex }}>{item.sublabel}</span>
                  </div>
                  <div className="text-white/50 text-xs">{item.description}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 shrink-0"
          >
            <ShieldCheck className="w-4 h-4 text-[#B87333]" />
            <span className="text-xs text-white/35 font-mono">AZROC #188504</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
