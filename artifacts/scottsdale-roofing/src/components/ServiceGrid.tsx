import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Layers, Droplets, CloudLightning, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Layers,
    title: "Tile Roof Restoration",
    tagline: "Crafted for Arizona luxury.",
    description:
      "Premium Ludowici and Monier clay tile installations built to withstand 110°F+ heat and UV radiation. We match existing tile for seamless repairs or provide complete architectural upgrades.",
    features: ["Free color-match inspection", "50-year tile warranty", "Heat-shield underlayment"],
    gradient: "from-amber-900/30 to-orange-900/20",
    accent: "#B87333",
  },
  {
    icon: Droplets,
    title: "Foam (SPF) Coatings",
    tagline: "The Arizona performance standard.",
    description:
      "Spray Polyurethane Foam is the gold standard for flat and low-slope roofs in the desert. Superior insulation adds R-6.5 value while our silicone top coat reflects up to 85% of solar radiation.",
    features: ["R-6.5 insulation value", "Seamless waterproof barrier", "85% solar reflectance"],
    gradient: "from-teal-900/30 to-cyan-900/20",
    accent: "#4ECDC4",
  },
  {
    icon: CloudLightning,
    title: "Monsoon Damage Repair",
    tagline: "Emergency response within hours.",
    description:
      "Arizona monsoon season demands rapid response. Our emergency crews are on call 24/7 from July through September, with temporary tarping, leak sealing, and full insurance coordination.",
    features: ["24/7 emergency response", "Insurance claim support", "72-hour repair guarantee"],
    gradient: "from-blue-900/30 to-indigo-900/20",
    accent: "#60A5FA",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 44 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.2, // 0.2s stagger between each card
      ease: [0.25, 0.8, 0.25, 1],
    },
  }),
};

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="service-card group p-8 flex flex-col"
    >
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />

      <div className="relative z-10 flex flex-col h-full">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
          style={{
            background: `${service.accent}20`,
            border: `1px solid ${service.accent}30`,
          }}
        >
          <service.icon className="w-7 h-7" style={{ color: service.accent }} />
        </div>

        <div
          className="mb-1 text-xs font-semibold tracking-widest uppercase"
          style={{ color: service.accent }}
        >
          {service.tagline}
        </div>

        <h3 className="font-serif text-2xl font-bold text-white mb-3">{service.title}</h3>

        <p className="text-white/55 text-sm leading-relaxed mb-6 flex-1">{service.description}</p>

        <div className="space-y-2 mb-6 card-reveal">
          {service.features.map((f) => (
            <div key={f} className="flex items-center gap-2.5 text-sm text-white/70">
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: service.accent }}
              />
              {f}
            </div>
          ))}
        </div>

        <button
          onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          className="mt-auto flex items-center gap-2 text-sm font-semibold transition-all duration-300 card-reveal"
          style={{ color: service.accent }}
        >
          Get a Free Estimate
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}

export default function ServiceGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-20 relative">
      <div className="absolute inset-0" style={{ background: "rgba(26,26,27,0.97)" }} />
      <div className="absolute inset-0 section-pattern opacity-25" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-[#B87333] text-sm font-semibold tracking-widest uppercase mb-3 block">
            Elite Services
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Roofing Solutions for{" "}
            <span className="italic text-[#B87333]">Discerning</span> Homeowners
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Every project is managed by a dedicated project lead. No subcontractors. No shortcuts.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
