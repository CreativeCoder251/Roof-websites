import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, Star, ShieldCheck } from "lucide-react";

function AuthorityStrip() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-8 flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(90deg, #111112 0%, #1a1410 50%, #111112 100%)", borderBottom: "1px solid rgba(184,115,51,0.18)" }}
    >
      <div className="max-w-7xl mx-auto px-4 w-full flex items-center justify-center sm:justify-between gap-4 text-[10px] sm:text-xs text-white/45 font-medium tracking-wide">
        <div className="hidden sm:flex items-center gap-1.5">
          <ShieldCheck className="w-3 h-3 text-[#B87333]" />
          <span>Licensed, Bonded, &amp; Insured</span>
          <span className="text-[#B87333]/60 mx-1">|</span>
          <span className="text-white/55 font-mono">AZROC #188504</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-2.5 h-2.5 fill-[#B87333] text-[#B87333]" />
            ))}
          </div>
          <span className="text-white/60 font-semibold">5.0 Google Rating</span>
          <span className="text-white/30">(400+ Reviews)</span>
        </div>
        <div className="hidden md:flex items-center gap-1.5">
          <span className="text-white/30">Scottsdale's #1 Elite Roofing Contractor</span>
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <AuthorityStrip />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "shadow-2xl py-3"
            : "py-4"
        }`}
        style={{
          top: "32px",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          background: scrolled
            ? "rgba(26, 26, 27, 0.92)"
            : "rgba(26, 26, 27, 0.55)",
          borderBottom: scrolled ? "1px solid rgba(184,115,51,0.18)" : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full copper-gradient flex items-center justify-center shadow-lg flex-shrink-0">
              <span className="text-white font-bold text-xs font-serif">SE</span>
            </div>
            <div>
              <span className="font-serif text-base sm:text-lg font-bold text-white leading-tight block">Scottsdale Elite</span>
              <span className="text-[10px] text-[#B87333] tracking-widest uppercase font-medium">Roofing</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7">
            {["Services", "Gallery", "Calculator", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-sm text-white/65 hover:text-[#B87333] transition-colors duration-200 font-medium tracking-wide"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+14805550100"
              className="btn-copper px-4 py-2.5 text-sm font-bold gap-2 hidden sm:inline-flex animate-pulse-copper"
            >
              <Phone className="w-4 h-4" />
              Call 24/7
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2.5 text-white/80 hover:text-white min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed left-0 right-0 z-40 border-t border-[#B87333]/20 py-6 px-6 md:hidden"
            style={{
              top: "calc(32px + 57px)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              background: "rgba(26, 26, 27, 0.97)",
            }}
          >
            <nav className="flex flex-col gap-4">
              {["Services", "Gallery", "Calculator", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="text-left text-white/80 hover:text-[#B87333] transition-colors py-2 text-base font-medium min-h-[44px]"
                >
                  {item}
                </button>
              ))}
              <a
                href="tel:+14805550100"
                className="btn-copper px-6 py-3 text-sm font-bold gap-2 mt-2 w-full justify-center"
              >
                <Phone className="w-4 h-4" />
                Call 24/7 — (480) 555-0100
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
