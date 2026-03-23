import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { MapPin, Phone, ArrowRight, CheckCircle, ChevronRight } from "lucide-react";

const serviceOptions = [
  "Tile Roof Restoration",
  "Foam (SPF) Coating",
  "Monsoon/Storm Damage",
  "New Roof Installation",
  "Roof Inspection",
  "Other / Not Sure",
];

export default function LeadForm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [step, setStep] = useState<1 | 2 | "success">(1);
  const [zip, setZip] = useState("");
  const [service, setService] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 10);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  };

  const handleStep1 = () => {
    const errs: Record<string, string> = {};
    if (!/^\d{5}$/.test(zip)) errs.zip = "Enter a valid 5-digit ZIP code";
    if (!service) errs.service = "Please select a service type";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStep(2);
  };

  const handleStep2 = async () => {
    const errs: Record<string, string> = {};
    const digits = phone.replace(/\D/g, "");
    if (digits.length !== 10) errs.phone = "Enter a valid 10-digit phone number";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setStep("success");
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #1A1A1B 0%, #1e1612 50%, #1A1A1B 100%)" }}
      />
      <div className="absolute inset-0 section-pattern opacity-30" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] opacity-10 blur-3xl rounded-full"
        style={{ background: "#B87333" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — benefits copy */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#B87333] text-sm font-semibold tracking-widest uppercase mb-3 block">
              Get Your Free Estimate
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Start Your Project{" "}
              <span className="italic text-[#B87333]">Today.</span>
            </h2>
            <p className="text-white/55 text-lg mb-8 leading-relaxed">
              Complete the short form and a dedicated project specialist will contact you within 2 hours to schedule your complimentary inspection.
            </p>

            <div className="space-y-4">
              {[
                { text: "No-obligation estimate — always free" },
                { text: "Same-day response guaranteed" },
                { text: "$0 Down financing — approval in minutes" },
                { text: "Licensed, bonded, insured — AZROC #188504" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#B87333] flex-shrink-0" />
                  <span className="text-white/65 text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-white/10">
              <p className="text-white/40 text-xs mb-3 uppercase tracking-widest font-medium">
                Emergency? Call Direct
              </p>
              <a
                href="tel:+14805550100"
                className="flex items-center gap-3 text-[#B87333] hover:text-white transition-colors group"
              >
                <Phone className="w-6 h-6" />
                <span className="font-bold text-2xl font-serif group-hover:underline">
                  (480) 555-0100
                </span>
              </a>
              <p className="text-white/30 text-xs mt-1 ml-9">Available 24/7 for emergency repairs</p>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="glass-card p-8 lg:p-10" style={{ borderRadius: "16px" }}>
              <AnimatePresence mode="wait">
                {step === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-8"
                  >
                    <div className="w-20 h-20 rounded-full bg-[#B87333]/20 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-[#B87333]" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-white mb-3">You're Confirmed!</h3>
                    <p className="text-white/55 text-sm leading-relaxed mb-6">
                      A project specialist will call{" "}
                      <span className="text-white font-semibold">{phone}</span> within 2 hours to schedule your free inspection.
                    </p>
                    <div className="glass rounded-2xl p-4 text-left">
                      <p className="text-white/40 text-xs uppercase tracking-widest mb-2">Your Request</p>
                      <p className="text-white/80 text-sm">
                        <span className="text-[#B87333]">ZIP:</span> {zip}
                      </p>
                      <p className="text-white/80 text-sm">
                        <span className="text-[#B87333]">Service:</span> {service}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Step indicator */}
                    <div className="flex items-center gap-3 mb-8">
                      {[1, 2].map((s) => (
                        <div key={s} className="flex items-center gap-2">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                              step >= s
                                ? "bg-[#B87333] text-white"
                                : "bg-white/10 text-white/30"
                            }`}
                          >
                            {s}
                          </div>
                          {s < 2 && (
                            <ChevronRight
                              className={`w-4 h-4 ${step > s ? "text-[#B87333]" : "text-white/20"}`}
                            />
                          )}
                        </div>
                      ))}
                      <span className="text-white/40 text-sm ml-2">
                        {step === 1 ? "Your location & needs" : "Contact information"}
                      </span>
                    </div>

                    {/* Step 1 */}
                    {step === 1 && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                      >
                        <div>
                          <label className="flex items-center gap-2 text-white/70 text-sm font-semibold mb-2 uppercase tracking-wide">
                            <MapPin className="w-4 h-4 text-[#B87333]" />
                            ZIP Code
                          </label>
                          <input
                            type="text"
                            inputMode="numeric"
                            maxLength={5}
                            autoComplete="postal-code"
                            value={zip}
                            onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
                            placeholder="85251"
                            className={`w-full px-5 py-3.5 rounded-2xl bg-white/5 border text-white placeholder:text-white/25 focus:outline-none transition-colors text-lg min-h-[44px] ${
                              errors.zip
                                ? "border-red-500/50"
                                : "border-white/10 focus:border-[#B87333]/60"
                            }`}
                          />
                          {errors.zip && (
                            <p className="text-red-400 text-xs mt-1.5">{errors.zip}</p>
                          )}
                        </div>

                        <div>
                          <label className="text-white/70 text-sm font-semibold mb-3 uppercase tracking-wide block">
                            Service Needed
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {serviceOptions.map((opt) => (
                              <button
                                key={opt}
                                onClick={() => setService(opt)}
                                className={`px-3 py-3 rounded-2xl text-xs font-medium text-left transition-all duration-200 min-h-[44px] leading-tight ${
                                  service === opt
                                    ? "bg-[#B87333]/20 border border-[#B87333]/60 text-[#B87333]"
                                    : "bg-white/5 border border-white/10 text-white/50 hover:bg-white/10 hover:text-white"
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                          {errors.service && (
                            <p className="text-red-400 text-xs mt-1.5">{errors.service}</p>
                          )}
                        </div>

                        <button
                          onClick={handleStep1}
                          className="btn-copper w-full py-4 font-bold text-base gap-2"
                        >
                          Continue
                          <ArrowRight className="w-5 h-5" />
                        </button>
                      </motion.div>
                    )}

                    {/* Step 2 */}
                    {step === 2 && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                      >
                        <div className="glass rounded-2xl px-4 py-3 text-sm">
                          <span className="text-white/40">Service: </span>
                          <span className="text-[#B87333] font-medium">{service}</span>
                          <span className="text-white/40 ml-3">ZIP: </span>
                          <span className="text-white font-medium">{zip}</span>
                        </div>

                        <div>
                          <label className="flex items-center gap-2 text-white/70 text-sm font-semibold mb-2 uppercase tracking-wide">
                            <Phone className="w-4 h-4 text-[#B87333]" />
                            Your Phone Number
                          </label>
                          <input
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            value={phone}
                            onChange={(e) => setPhone(formatPhone(e.target.value))}
                            placeholder="(480) 555-0100"
                            className={`w-full px-5 py-3.5 rounded-2xl bg-white/5 border text-white placeholder:text-white/25 focus:outline-none transition-colors text-lg min-h-[44px] ${
                              errors.phone
                                ? "border-red-500/50"
                                : "border-white/10 focus:border-[#B87333]/60"
                            }`}
                          />
                          {errors.phone && (
                            <p className="text-red-400 text-xs mt-1.5">{errors.phone}</p>
                          )}
                          <p className="text-white/30 text-xs mt-1.5">
                            We'll call within 2 hours, never spam.
                          </p>
                        </div>

                        <button
                          onClick={handleStep2}
                          disabled={loading}
                          className="btn-copper w-full py-4 font-bold text-base gap-2 disabled:opacity-70"
                        >
                          {loading ? (
                            <span className="flex items-center gap-2 justify-center">
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              Submitting...
                            </span>
                          ) : (
                            <>
                              Get My Free Estimate
                              <ArrowRight className="w-5 h-5" />
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => setStep(1)}
                          className="w-full text-white/30 text-sm hover:text-white/60 transition-colors py-2"
                        >
                          ← Back
                        </button>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
