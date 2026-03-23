import { Phone, MapPin, Mail, ArrowRight } from "lucide-react";

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[#B87333]/15">
      <div className="absolute inset-0" style={{ background: "#111112" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full copper-gradient flex items-center justify-center">
                <span className="text-white font-bold text-sm font-serif">SE</span>
              </div>
              <div>
                <span className="font-serif text-xl font-bold text-white block">Scottsdale Elite Roofing</span>
                <span className="text-xs text-[#B87333] tracking-widest uppercase">Licensed AZROC #123456</span>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm mb-6">
              Arizona's premier luxury roofing contractor. Serving Scottsdale, Paradise Valley, Arcadia, and the greater Phoenix metropolitan area since 2001.
            </p>
            <a
              href="tel:+14805550100"
              className="btn-copper inline-flex px-6 py-3 text-sm font-bold gap-2"
            >
              <Phone className="w-4 h-4" />
              Call (480) 555-0100
            </a>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Services</h4>
            <ul className="space-y-3">
              {["Tile Roof Restoration", "Foam SPF Coatings", "Monsoon Damage Repair", "Metal Roofing", "Roof Inspection"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollTo("services")}
                    className="text-white/40 hover:text-[#B87333] text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+14805550100" className="flex items-start gap-3 text-white/40 hover:text-[#B87333] transition-colors text-sm group">
                  <Phone className="w-4 h-4 mt-0.5 text-[#B87333]" />
                  <div>
                    <div className="font-medium text-white/70 group-hover:text-[#B87333]">(480) 555-0100</div>
                    <div className="text-xs">24/7 Emergency Line</div>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:info@scottsdaleeliteroofing.com" className="flex items-start gap-3 text-white/40 hover:text-[#B87333] transition-colors text-sm group">
                  <Mail className="w-4 h-4 mt-0.5 text-[#B87333]" />
                  <div>
                    <div className="font-medium text-white/70 group-hover:text-[#B87333]">info@scottsdaleelite.com</div>
                    <div className="text-xs">Response within 2 hours</div>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 text-[#B87333] flex-shrink-0" />
                  <div className="text-white/40">
                    <div className="font-medium text-white/70">8901 E Via de Ventura</div>
                    <div>Scottsdale, AZ 85258</div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/25">
          <p>© {new Date().getFullYear()} Scottsdale Elite Roofing. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>ROC License #123456</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
