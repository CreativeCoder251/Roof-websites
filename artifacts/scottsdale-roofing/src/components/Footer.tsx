import { Phone, MapPin, Mail, ArrowRight, ShieldCheck } from "lucide-react";

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[#B87333]/15">
      <div className="absolute inset-0" style={{ background: "#111112" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand block */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full copper-gradient flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm font-serif">SE</span>
              </div>
              <div>
                <span className="font-serif text-xl font-bold text-white block">
                  Scottsdale Elite Roofing
                </span>
                <span className="text-xs text-[#B87333] tracking-widest uppercase font-mono">
                  AZROC Licensed #188504
                </span>
              </div>
            </div>

            <p className="text-white/40 text-sm leading-relaxed max-w-sm mb-4">
              Arizona's premier luxury roofing contractor. Serving Scottsdale, Paradise Valley, Arcadia, and the greater Phoenix metropolitan area since 2001.
            </p>

            {/* Physical address — legal compliance */}
            <div className="flex items-start gap-2.5 mb-6 p-3.5 rounded-2xl border border-white/6 bg-white/3">
              <MapPin className="w-4 h-4 mt-0.5 text-[#B87333] flex-shrink-0" />
              <div className="text-sm">
                <div className="text-white/70 font-medium">8901 E Via de Ventura, Suite 105</div>
                <div className="text-white/40">Scottsdale, AZ 85258</div>
                <div className="text-white/30 text-xs mt-0.5 font-mono">ROC License #188504 | Bonded &amp; Insured</div>
              </div>
            </div>

            <a
              href="tel:+14805550100"
              className="btn-copper inline-flex px-6 py-3 text-sm font-bold gap-2"
            >
              <Phone className="w-4 h-4" />
              Call (480) 555-0100
            </a>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Services</h4>
            <ul className="space-y-3">
              {[
                "Tile Roof Restoration",
                "Foam SPF Coatings",
                "Monsoon Damage Repair",
                "Metal Roofing",
                "Roof Inspection",
              ].map((item) => (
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

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+14805550100"
                  className="flex items-start gap-3 text-sm group"
                >
                  <Phone className="w-4 h-4 mt-0.5 text-[#B87333] flex-shrink-0" />
                  <div>
                    <div className="font-medium text-white/70 group-hover:text-[#B87333] transition-colors">
                      (480) 555-0100
                    </div>
                    <div className="text-white/30 text-xs">24/7 Emergency Line</div>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@scottsdaleelite.com"
                  className="flex items-start gap-3 text-sm group"
                >
                  <Mail className="w-4 h-4 mt-0.5 text-[#B87333] flex-shrink-0" />
                  <div>
                    <div className="font-medium text-white/70 group-hover:text-[#B87333] transition-colors">
                      info@scottsdaleelite.com
                    </div>
                    <div className="text-white/30 text-xs">Response within 2 hours</div>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-center gap-2 mt-4 px-3 py-2.5 rounded-xl bg-[#B87333]/8 border border-[#B87333]/15">
                  <ShieldCheck className="w-4 h-4 text-[#B87333] flex-shrink-0" />
                  <div>
                    <div className="text-white/60 text-xs font-medium">Licensed &amp; Insured</div>
                    <div className="text-[#B87333] text-xs font-mono">AZROC #188504</div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/25">
          <p>© {new Date().getFullYear()} Scottsdale Elite Roofing, LLC. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-5">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span className="text-[#B87333]/40 font-mono">AZROC ROC #188504</span>
            <span>Scottsdale, AZ 85258</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
