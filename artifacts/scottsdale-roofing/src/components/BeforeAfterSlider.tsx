import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { MoveHorizontal } from "lucide-react";

/** SVG-based realistic Arizona tile roof — aged version */
function AgedTileRoof() {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 800 450"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="aged-tile" x="0" y="0" width="80" height="44" patternUnits="userSpaceOnUse">
          {/* Row 1 tile */}
          <path d="M0 22 Q40 0 80 22 L80 44 Q40 22 0 44 Z" fill="#5a3a20" />
          <path d="M0 22 Q40 4 80 22" stroke="#3d2510" strokeWidth="1.5" fill="none" />
          {/* Row 0 tile (offset) */}
          <path d="M-40 0 Q0 -22 40 0 L40 22 Q0 0 -40 22 Z" fill="#6b4428" />
          <path d="M40 0 Q80 -22 120 0 L120 22 Q80 0 40 22 Z" fill="#6b4428" />
        </pattern>
        <pattern id="aged-tile-2" x="40" y="22" width="80" height="44" patternUnits="userSpaceOnUse">
          <path d="M0 22 Q40 0 80 22 L80 44 Q40 22 0 44 Z" fill="#6b4428" />
          <path d="M0 22 Q40 4 80 22" stroke="#3d2510" strokeWidth="1.5" fill="none" />
          <path d="M-40 0 Q0 -22 40 0 L40 22 Q0 0 -40 22 Z" fill="#5a3a20" />
          <path d="M40 0 Q80 -22 120 0 L120 22 Q80 0 40 22 Z" fill="#5a3a20" />
        </pattern>
        <filter id="aged-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feBlend in="SourceGraphic" mode="multiply" />
        </filter>
        <linearGradient id="aged-overlay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0a00" stopOpacity="0.5" />
          <stop offset="40%" stopColor="#2a1505" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#0d0500" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="#2a1505" />
      <rect width="800" height="450" fill="url(#aged-tile)" />
      <rect width="800" height="450" fill="url(#aged-tile-2)" opacity="0.6" />

      {/* Damage marks */}
      <ellipse cx="240" cy="140" rx="30" ry="18" fill="#1a0800" opacity="0.8" />
      <ellipse cx="560" cy="220" rx="22" ry="14" fill="#1a0800" opacity="0.7" />
      <ellipse cx="140" cy="300" rx="18" ry="10" fill="#1a0800" opacity="0.6" />
      {/* Cracks */}
      <line x1="240" y1="125" x2="260" y2="160" stroke="#0d0500" strokeWidth="2.5" opacity="0.9" />
      <line x1="255" y1="140" x2="225" y2="155" stroke="#0d0500" strokeWidth="1.5" opacity="0.7" />
      <line x1="560" y1="208" x2="580" y2="235" stroke="#0d0500" strokeWidth="2" opacity="0.8" />
      {/* Algae staining */}
      <ellipse cx="400" cy="200" rx="120" ry="60" fill="#2d3a1a" opacity="0.3" />
      <ellipse cx="150" cy="350" rx="80" ry="40" fill="#1a2d1a" opacity="0.25" />
      {/* UV fade streaks */}
      <rect x="0" y="0" width="800" height="450" fill="url(#aged-overlay)" />

      {/* Watermark label */}
      <rect x="20" y="18" width="130" height="34" rx="17" fill="rgba(0,0,0,0.6)" />
      <circle cx="42" cy="35" r="6" fill="#ef4444" />
      <text x="54" y="40" fontFamily="Inter, sans-serif" fontSize="13" fill="#fca5a5" fontWeight="600">Before</text>
    </svg>
  );
}

/** SVG-based realistic Arizona tile roof — new premium version */
function NewTileRoof() {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 800 450"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="new-tile" x="0" y="0" width="80" height="44" patternUnits="userSpaceOnUse">
          <path d="M0 22 Q40 0 80 22 L80 44 Q40 22 0 44 Z" fill="#c27843" />
          <path d="M0 22 Q40 4 80 22" stroke="#a05c2c" strokeWidth="1" fill="none" />
          <path d="M-40 0 Q0 -22 40 0 L40 22 Q0 0 -40 22 Z" fill="#d4895a" />
          <path d="M40 0 Q80 -22 120 0 L120 22 Q80 0 40 22 Z" fill="#d4895a" />
        </pattern>
        <pattern id="new-tile-2" x="40" y="22" width="80" height="44" patternUnits="userSpaceOnUse">
          <path d="M0 22 Q40 0 80 22 L80 44 Q40 22 0 44 Z" fill="#d4895a" />
          <path d="M0 22 Q40 4 80 22" stroke="#a05c2c" strokeWidth="1" fill="none" />
          <path d="M-40 0 Q0 -22 40 0 L40 22 Q0 0 -40 22 Z" fill="#c27843" />
          <path d="M40 0 Q80 -22 120 0 L120 22 Q80 0 40 22 Z" fill="#c27843" />
        </pattern>
        <linearGradient id="new-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="new-sky-ref" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0a1a2e" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="#8b4a1a" />
      <rect width="800" height="450" fill="url(#new-tile)" />
      <rect width="800" height="450" fill="url(#new-tile-2)" opacity="0.65" />
      <rect width="800" height="450" fill="url(#new-sheen)" />
      <rect width="800" height="450" fill="url(#new-sky-ref)" />

      {/* Ridge line cap */}
      <rect x="0" y="0" width="800" height="14" rx="0" fill="#6b3510" />
      <rect x="0" y="12" width="800" height="4" fill="rgba(255,255,255,0.06)" />

      {/* Watermark label */}
      <rect x="20" y="18" width="130" height="34" rx="17" fill="rgba(0,0,0,0.55)" />
      <circle cx="42" cy="35" r="6" fill="#B87333" />
      <text x="54" y="40" fontFamily="Inter, sans-serif" fontSize="13" fill="#f5c88c" fontWeight="600">After</text>
    </svg>
  );
}

export default function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [sliderPos, setSliderPos] = useState(50);
  const isDragging = useRef(false);

  const updateSlider = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(4, Math.min(96, (x / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => { isDragging.current = true; updateSlider(e.clientX); };
  const handleMouseMove = (e: React.MouseEvent) => { if (!isDragging.current) return; updateSlider(e.clientX); };
  const handleMouseUp = () => { isDragging.current = false; };
  const handleTouchStart = (e: React.TouchEvent) => { isDragging.current = true; updateSlider(e.touches[0].clientX); };
  const handleTouchMove = (e: React.TouchEvent) => { if (!isDragging.current) return; updateSlider(e.touches[0].clientX); };
  const handleTouchEnd = () => { isDragging.current = false; };

  // Auto-animate once on mount
  useEffect(() => {
    if (!isInView) return;
    let pos = 50;
    let dir = -1;
    let frames = 0;
    const anim = setInterval(() => {
      if (isDragging.current) { clearInterval(anim); return; }
      pos += dir * 0.6;
      frames++;
      if (pos <= 20 || frames > 50) { dir = 1; }
      if (pos >= 80 || frames > 100) { clearInterval(anim); setSliderPos(50); return; }
      setSliderPos(pos);
    }, 16);
    return () => clearInterval(anim);
  }, [isInView]);

  return (
    <section ref={sectionRef} id="gallery" className="py-20 relative">
      <div className="absolute inset-0 section-pattern opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-[#B87333] text-sm font-semibold tracking-widest uppercase mb-3 block">
            Transformation Gallery
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            See the <span className="italic text-[#B87333]">Difference</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Drag the slider to compare a weathered Scottsdale tile roof after 15 Arizona summers with a premium Ludowici restoration.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div
            ref={containerRef}
            className="relative rounded-2xl overflow-hidden select-none cursor-ew-resize shadow-2xl border border-white/8"
            style={{ aspectRatio: "16/9" }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* BEFORE — full width base */}
            <div className="absolute inset-0 pointer-events-none">
              <AgedTileRoof />
            </div>

            {/* AFTER — clipped left side */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <NewTileRoof />
            </div>

            {/* Divider line */}
            <div
              className="absolute top-0 bottom-0 z-20 pointer-events-none"
              style={{ left: `${sliderPos}%`, width: "2px", background: "rgba(255,255,255,0.7)", transform: "translateX(-1px)" }}
            />

            {/* Drag handle */}
            <div
              className="absolute top-0 bottom-0 z-30 flex items-center justify-center"
              style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
            >
              <div
                className="w-12 h-12 rounded-full border-3 border-white shadow-2xl flex items-center justify-center cursor-ew-resize"
                style={{
                  background: "linear-gradient(135deg, #B87333, #c98440)",
                  border: "3px solid white",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.5), 0 0 0 2px rgba(184,115,51,0.3)",
                }}
              >
                <MoveHorizontal className="w-5 h-5 text-white" />
              </div>
            </div>

            {/* Label overlay */}
            <div className="absolute bottom-4 right-4 z-20">
              <div className="glass rounded-xl px-3 py-1.5 text-xs text-white/60 font-medium">
                ← Drag to compare →
              </div>
            </div>
          </div>

          {/* Stats below slider */}
          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            {[
              { value: "50+", label: "Year Tile Warranty" },
              { value: "40%", label: "Cooling Cost Reduction" },
              { value: "3–7", label: "Days to Complete" },
            ].map((stat) => (
              <div key={stat.label} className="glass-card py-4 px-3">
                <div className="font-serif text-2xl font-bold text-[#B87333]">{stat.value}</div>
                <div className="text-white/50 text-xs mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
