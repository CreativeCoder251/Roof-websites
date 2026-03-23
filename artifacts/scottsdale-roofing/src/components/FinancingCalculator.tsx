import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { DollarSign, TrendingDown, ShieldCheck } from "lucide-react";

/**
 * Amortized loan formula: M = P [ r(1+r)^n / ((1+r)^n - 1) ]
 * P = principal, r = monthly interest rate, n = total months
 * Default: $15,000 / 60 months / 6.9% APR → $296/mo
 */
function calculateMonthlyPayment(principal: number, annualRate: number, months: number): number {
  const r = annualRate / 100 / 12;
  if (r === 0) return principal / months;
  const rn = Math.pow(1 + r, months);
  return (principal * r * rn) / (rn - 1);
}

export default function FinancingCalculator() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [projectCost, setProjectCost] = useState(15000);
  const [months, setMonths] = useState(60);
  const [apr, setApr] = useState(6.9);

  const monthly = calculateMonthlyPayment(projectCost, apr, months);
  const totalPaid = monthly * months;
  const totalInterest = totalPaid - projectCost;

  const termOptions = [24, 36, 48, 60, 84, 120];

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="calculator" className="py-20 relative">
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
            $0 Down Financing
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            See Your Monthly Payment
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Flexible financing from 24 to 120 months. Approved in minutes with no hard credit pull.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass-card p-8 lg:p-10" style={{ borderRadius: "16px" }}>
            <div className="grid lg:grid-cols-2 gap-10">

              {/* Left — controls */}
              <div className="space-y-8">
                <div>
                  <label className="flex items-center gap-2 text-white/70 text-sm font-semibold mb-3 tracking-wide uppercase">
                    <DollarSign className="w-4 h-4 text-[#B87333]" />
                    Project Cost
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B87333] font-bold text-lg select-none">$</span>
                    <input
                      type="number"
                      min={3000}
                      max={200000}
                      step={500}
                      value={projectCost}
                      onChange={(e) => setProjectCost(Math.max(3000, Number(e.target.value)))}
                      className="w-full pl-10 pr-4 py-3.5 rounded-2xl bg-white/5 border border-white/10 focus:border-[#B87333]/60 focus:outline-none text-white text-lg font-semibold transition-colors min-h-[44px]"
                    />
                  </div>
                  <input
                    type="range"
                    min={3000}
                    max={100000}
                    step={500}
                    value={Math.min(projectCost, 100000)}
                    onChange={(e) => setProjectCost(Number(e.target.value))}
                    className="slider-thumb w-full mt-3 h-1.5 rounded-full outline-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #B87333 ${((Math.min(projectCost, 100000) - 3000) / 97000) * 100}%, rgba(255,255,255,0.1) ${((Math.min(projectCost, 100000) - 3000) / 97000) * 100}%)`,
                    }}
                  />
                  <div className="flex justify-between text-xs text-white/30 mt-1">
                    <span>$3k</span>
                    <span>$100k</span>
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-white/70 text-sm font-semibold mb-3 tracking-wide uppercase">
                    <TrendingDown className="w-4 h-4 text-[#B87333]" />
                    APR ({apr.toFixed(1)}%)
                  </label>
                  <input
                    type="range"
                    min={3.9}
                    max={19.9}
                    step={0.1}
                    value={apr}
                    onChange={(e) => setApr(parseFloat(Number(e.target.value).toFixed(1)))}
                    className="slider-thumb w-full h-1.5 rounded-full outline-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #B87333 ${((apr - 3.9) / 16) * 100}%, rgba(255,255,255,0.1) ${((apr - 3.9) / 16) * 100}%)`,
                    }}
                  />
                  <div className="flex justify-between text-xs text-white/30 mt-1">
                    <span>3.9%</span>
                    <span>19.9%</span>
                  </div>
                </div>

                <div>
                  <label className="text-white/70 text-sm font-semibold mb-3 tracking-wide uppercase block">
                    Loan Term
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {termOptions.map((t) => (
                      <button
                        key={t}
                        onClick={() => setMonths(t)}
                        className={`py-2.5 rounded-2xl text-sm font-semibold transition-all duration-200 min-h-[44px] ${
                          months === t
                            ? "bg-[#B87333] text-white shadow-lg"
                            : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {t} mo
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right — result */}
              <div className="flex flex-col justify-center">
                <div
                  className="text-center p-8 rounded-2xl"
                  style={{
                    background: "rgba(184,115,51,0.08)",
                    border: "1px solid rgba(184,115,51,0.22)",
                  }}
                >
                  <div className="text-[#B87333] text-xs font-semibold tracking-widest uppercase mb-2">
                    Your Estimated Payment
                  </div>
                  <motion.div
                    key={monthly.toFixed(0)}
                    initial={{ scale: 0.88, opacity: 0.4 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="font-serif font-bold text-white"
                    style={{ fontSize: "clamp(2.8rem, 8vw, 4rem)", lineHeight: 1.1 }}
                  >
                    ${monthly.toFixed(0)}<span className="text-[#B87333]">/mo</span>
                    <span className="text-white/30 text-lg">*</span>
                  </motion.div>
                  <div className="text-white/35 text-xs mt-1.5">
                    Based on amortized loan formula M = P[r(1+r)ⁿ / ((1+r)ⁿ−1)]
                  </div>

                  <div className="mt-5 pt-5 border-t border-white/10 space-y-2 text-left">
                    {[
                      { label: "Project Amount", value: `$${projectCost.toLocaleString()}` },
                      { label: "Total Interest", value: `$${totalInterest.toFixed(0)}` },
                      { label: "Total Cost", value: `$${totalPaid.toFixed(0)}` },
                      { label: "APR", value: `${apr.toFixed(1)}%` },
                      { label: "Term", value: `${months} months` },
                    ].map((row) => (
                      <div key={row.label} className="flex justify-between text-xs">
                        <span className="text-white/35">{row.label}</span>
                        <span className="text-white/75 font-medium">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CRO CTA */}
                <button
                  onClick={scrollToContact}
                  className="btn-copper w-full mt-5 py-4 font-bold text-sm gap-2 animate-pulse-copper"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Check My Eligibility (No Credit Impact)
                </button>
                <p className="text-center text-white/25 text-xs mt-2.5 leading-relaxed">
                  *Estimated only. Actual rate based on credit approval. Soft pull only — zero impact to your credit score.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
