import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";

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
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass shadow-2xl py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full copper-gradient flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-sm font-serif">SE</span>
            </div>
            <div>
              <span className="font-serif text-lg font-bold text-white leading-tight block">Scottsdale Elite</span>
              <span className="text-xs text-[#B87333] tracking-widest uppercase font-medium">Roofing</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {["Services", "Gallery", "Calculator", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-sm text-white/70 hover:text-[#B87333] transition-colors duration-200 font-medium tracking-wide"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+14805550100"
              className="btn-copper px-5 py-2.5 text-sm font-semibold gap-2 hidden sm:inline-flex animate-pulse-copper"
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
            className="fixed top-[72px] left-0 right-0 z-40 glass border-t border-[#B87333]/20 py-6 px-6 md:hidden"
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
                className="btn-copper px-6 py-3 text-sm font-semibold gap-2 mt-2 w-full justify-center"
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
