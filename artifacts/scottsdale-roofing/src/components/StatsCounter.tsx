import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 23, suffix: "+", label: "Years in Scottsdale", sub: "Est. 2001" },
  { value: 1847, suffix: "", label: "Roofs Completed", sub: "Across the Valley" },
  { value: 5, suffix: ".0★", label: "Google Rating", sub: "400+ verified reviews" },
  { value: 100, suffix: "%", label: "Satisfaction Rate", sub: "30-day guarantee" },
];

function CountUp({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 2000;
    const steps = 60;
    const step = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [active, target]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-16 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #1A1A1B 0%, #1e1a16 50%, #1A1A1B 100%)" }} />
      <div className="absolute inset-0" style={{
        backgroundImage: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(184,115,51,0.06) 0%, transparent 70%)"
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="text-center p-6 rounded-2xl border border-[#B87333]/12 relative group overflow-hidden"
              style={{ background: "rgba(47,47,49,0.3)" }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: "radial-gradient(ellipse at center, rgba(184,115,51,0.06) 0%, transparent 70%)" }}
              />
              <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-1" style={{ color: "#B87333" }}>
                <CountUp target={stat.value} suffix={stat.suffix} active={isInView} />
              </div>
              <div className="text-white/80 font-semibold text-sm mb-0.5">{stat.label}</div>
              <div className="text-white/35 text-xs">{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
