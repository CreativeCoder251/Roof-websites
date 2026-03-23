import { useRef, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { MoveHorizontal } from "lucide-react";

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
    const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    updateSlider(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    updateSlider(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    updateSlider(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    updateSlider(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
  };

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
            See the Difference
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Drag the slider to compare a weathered Scottsdale tile roof with a stunning new installation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div
            ref={containerRef}
            className="before-after-slider relative aspect-video select-none cursor-ew-resize shadow-2xl"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #2d1a0a 0%, #4a2e1a 30%, #3a2510 60%, #261508 100%)" }}
            >
              <div className="absolute inset-0 opacity-20">
                <div className="w-full h-full" style={{
                  backgroundImage: `repeating-linear-gradient(
                    -45deg,
                    rgba(80,50,20,0.4) 0px,
                    rgba(80,50,20,0.4) 20px,
                    rgba(50,30,10,0.2) 20px,
                    rgba(50,30,10,0.2) 40px
                  )`
                }} />
              </div>
              <div className="absolute inset-0" style={{
                backgroundImage: `repeating-linear-gradient(
                  0deg,
                  transparent 0px,
                  transparent 28px,
                  rgba(90,55,20,0.3) 28px,
                  rgba(90,55,20,0.3) 30px
                ), repeating-linear-gradient(
                  90deg,
                  transparent 0px,
                  transparent 48px,
                  rgba(70,40,15,0.2) 48px,
                  rgba(70,40,15,0.2) 50px
                )`
              }} />
              <div className="relative text-center px-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 border border-red-500/30 mb-4">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-red-400 text-sm font-medium">Damaged — Before</span>
                </div>
                <p className="text-white/30 text-xs max-w-xs">Cracked, weathered tiles with storm damage and UV degradation after 15 Arizona summers</p>
              </div>
            </div>

            <div
              className="absolute inset-0 flex items-center justify-center overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <div style={{ background: "linear-gradient(135deg, #1a2a1a 0%, #2a4a2a 30%, #1e381e 60%, #152615 100%)" }} className="absolute inset-0" />
              <div className="absolute inset-0 opacity-25">
                <div className="w-full h-full" style={{
                  backgroundImage: `repeating-linear-gradient(
                    -45deg,
                    rgba(40,80,40,0.4) 0px,
                    rgba(40,80,40,0.4) 20px,
                    rgba(20,60,20,0.2) 20px,
                    rgba(20,60,20,0.2) 40px
                  )`
                }} />
              </div>
              <div className="absolute inset-0" style={{
                backgroundImage: `repeating-linear-gradient(
                  0deg,
                  transparent 0px,
                  transparent 28px,
                  rgba(50,100,60,0.4) 28px,
                  rgba(50,100,60,0.4) 30px
                ), repeating-linear-gradient(
                  90deg,
                  transparent 0px,
                  transparent 48px,
                  rgba(40,80,50,0.25) 48px,
                  rgba(40,80,50,0.25) 50px
                )`
              }} />
              <div className="relative text-center px-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 border border-[#B87333]/40 mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#B87333] animate-pulse" />
                  <span className="text-[#B87333] text-sm font-medium">Restored — After</span>
                </div>
                <p className="text-white/30 text-xs max-w-xs">Premium Ludowici tile installation with integrated heat-shield coating and 50-year warranty</p>
              </div>
            </div>

            <div
              className="absolute top-0 bottom-0 z-20 flex items-center justify-center"
              style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
            >
              <div className="w-0.5 h-full bg-white/40" />
              <div className="absolute w-12 h-12 rounded-full bg-[#B87333] border-4 border-white shadow-2xl flex items-center justify-center cursor-ew-resize">
                <MoveHorizontal className="w-5 h-5 text-white" />
              </div>
            </div>

            <div className="absolute bottom-4 right-4 z-10 glass rounded-lg px-3 py-1.5 text-xs text-white/60">
              Drag to compare
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            {[
              { value: "50+", label: "Years Warranty" },
              { value: "40%", label: "Energy Savings" },
              { value: "72hrs", label: "Install Time" },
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
