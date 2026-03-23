import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CloudRain, Sun, Shield, Phone, Zap } from "lucide-react";

type WeatherMode = "clear" | "storm";

interface WeatherData {
  mode: WeatherMode;
  condition: string;
  temp?: number;
  description: string;
}

/**
 * High-fidelity weather logic.
 * In production: swap fetchWeather() to call OpenWeatherMap API at:
 *   https://api.openweathermap.org/data/2.5/weather?q=Scottsdale,AZ,US&appid={KEY}
 * and check data.weather[0].main for: 'Rain' | 'Thunderstorm' | 'Drizzle' | 'Clouds'
 *
 * Storm conditions trigger: Rain, Drizzle, Thunderstorm, Clouds
 * Clear conditions: Clear, Sunny
 */
function getWeatherSimulation(): WeatherData {
  const d = new Date();
  const hour = d.getHours();
  const dayOfMonth = d.getDate();
  const month = d.getMonth() + 1;

  // July–September = Arizona monsoon season → higher storm probability
  const isMonsoonSeason = month >= 7 && month <= 9;
  const isAfternoonStorm = hour >= 14 && hour <= 19;

  const stormTrigger =
    isMonsoonSeason
      ? (dayOfMonth % 3 === 0 || isAfternoonStorm)
      : dayOfMonth % 7 === 0;

  if (stormTrigger) {
    return {
      mode: "storm",
      condition: "Thunderstorm",
      temp: 91,
      description: "Active monsoon conditions detected over the Valley",
    };
  }

  return {
    mode: "clear",
    condition: "Clear",
    temp: 97,
    description: "Clear skies with extreme UV index across Scottsdale",
  };
}

export default function Hero() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate async API call for weather
    const timer = setTimeout(() => {
      setWeather(getWeatherSimulation());
      setIsLoaded(true);
    }, 120);
    return () => clearTimeout(timer);
  }, []);

  const isStorm = weather?.mode === "storm";

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center overflow-hidden transition-colors duration-[1200ms] ${
        isStorm ? "hero-storm" : "hero-dark"
      }`}
    >
      <div className="absolute inset-0 section-pattern opacity-40" />

      {/* Storm lightning effect */}
      <AnimatePresence>
        {isStorm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 overflow-hidden pointer-events-none"
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-px bg-gradient-to-b from-blue-300/40 to-transparent"
                style={{ left: `${12 + i * 18}%`, top: 0, height: `${35 + i * 10}%` }}
                animate={{ opacity: [0, 0.8, 0] }}
                transition={{
                  duration: 0.12,
                  repeat: Infinity,
                  repeatDelay: 2.5 + i * 1.8,
                  delay: i * 0.9,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] opacity-10 pointer-events-none transition-colors duration-[1200ms]">
        <div className={`w-full h-full rounded-full blur-3xl transition-colors duration-[1200ms] ${isStorm ? "bg-blue-600" : "bg-[#B87333]"}`} />
      </div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-5 pointer-events-none">
        <div className="w-full h-full rounded-full bg-[#B87333] blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20" style={{ paddingTop: "calc(32px + 57px + 48px)" }}>
        <div className="max-w-4xl">

          {/* Weather badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className={`mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm border transition-colors duration-700 ${
              isStorm
                ? "bg-blue-950/60 border-blue-500/30 backdrop-blur-sm"
                : "glass border-[#B87333]/30"
            }`}
          >
            {isStorm ? (
              <>
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <CloudRain className="w-4 h-4 text-blue-400" />
                </motion.span>
                <span className="text-blue-300 font-semibold">Storm Alert — Emergency Response Teams Deployed</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4 text-[#B87333]" />
                <span className="text-[#B87333] font-medium">Serving Scottsdale &amp; Greater Phoenix</span>
                {weather?.temp && (
                  <span className="text-white/40 ml-1">• {weather.temp}°F Today</span>
                )}
              </>
            )}
          </motion.div>

          {/* Main headline — switches based on weather */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={isStorm ? "storm-headline" : "clear-headline"}
              initial={{ opacity: 0, y: 24 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6"
            >
              {isStorm ? (
                <>
                  <span className="text-blue-300">24/7 EMERGENCY</span>
                  <br />
                  <span className="text-white">MONSOON LEAK</span>
                  <br />
                  <span style={{ color: "#B87333" }}>REPAIR</span>
                </>
              ) : (
                <>
                  Scottsdale's{" "}
                  <span style={{ color: "#B87333" }}>Heat-Shield</span>
                  <br />
                  Roofing: Engineered
                  <br />
                  to Outlast the{" "}
                  <span className="italic">Arizona Sun.</span>
                </>
              )}
            </motion.h1>
          </AnimatePresence>

          {/* Sub-headline */}
          <AnimatePresence mode="wait">
            <motion.p
              key={isStorm ? "storm-sub" : "clear-sub"}
              initial={{ opacity: 0, y: 16 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="text-lg sm:text-xl text-white/65 max-w-2xl mb-10 leading-relaxed"
            >
              {isStorm
                ? "Monsoon damage doesn't wait — and neither do we. Emergency crews standing by across all Scottsdale ZIP codes for immediate tarping, leak sealing, and full damage assessment."
                : "Luxury Tile, SPF Foam, and Metal restorations with $0 Down Financing for elite homeowners. AZROC Licensed #188504. Scottsdale's top-rated roofer with 400+ 5-star reviews."}
            </motion.p>
          </AnimatePresence>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            {isStorm ? (
              <motion.button
                onClick={() => scrollTo("contact")}
                className="btn-copper px-8 py-4 text-base font-bold gap-3 animate-pulse-copper"
                animate={{
                  boxShadow: [
                    "0 0 0 0 rgba(184,115,51,0.5)",
                    "0 0 0 14px rgba(184,115,51,0)",
                    "0 0 0 0 rgba(184,115,51,0)",
                  ],
                }}
                transition={{ duration: 1.6, repeat: Infinity }}
              >
                <Zap className="w-5 h-5" />
                Priority Storm Response
              </motion.button>
            ) : (
              <button
                onClick={() => scrollTo("contact")}
                className="btn-copper px-8 py-4 text-base font-bold gap-3 animate-pulse-copper"
              >
                Get 72-Hour Rapid Repair
                <ArrowRight className="w-5 h-5" />
              </button>
            )}

            {isStorm ? (
              <a
                href="tel:+14805550100"
                className="btn-outline-copper px-8 py-4 text-base font-semibold gap-2"
                style={{ borderColor: "#60A5FA", color: "#60A5FA" }}
              >
                <Phone className="w-5 h-5" />
                Call Emergency Line
              </a>
            ) : (
              <button
                onClick={() => scrollTo("calculator")}
                className="btn-outline-copper px-8 py-4 text-base font-semibold"
              >
                Calculate Financing
              </button>
            )}
          </motion.div>

          {/* Trust signals */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isLoaded ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-5"
          >
            {[
              { icon: Shield, text: "AZROC Licensed #188504" },
              { icon: null, text: "$0 Down Financing" },
              { icon: null, text: "72-Hour Response Guarantee" },
              { icon: null, text: "5.0 ★ (400+ Reviews)" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 text-white/50 text-sm">
                {item.icon ? (
                  <item.icon className="w-4 h-4 text-[#B87333]" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B87333] inline-block flex-shrink-0" />
                )}
                <span>{item.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2.5 bg-[#B87333] rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
