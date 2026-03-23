import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CloudRain, Sun, Shield, Phone } from "lucide-react";

type WeatherMode = "normal" | "storm";

interface WeatherData {
  mode: WeatherMode;
  condition: string;
  temp?: number;
}

function getMockWeather(): WeatherData {
  const hour = new Date().getHours();
  const dayOfMonth = new Date().getDate();
  if (dayOfMonth % 7 === 0 || (hour >= 15 && hour <= 18 && dayOfMonth % 3 === 0)) {
    return { mode: "storm", condition: "Thunderstorm", temp: 89 };
  }
  return { mode: "normal", condition: "Sunny", temp: 94 };
}

export default function Hero() {
  const [weather, setWeather] = useState<WeatherData>({ mode: "normal", condition: "Loading..." });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const data = getMockWeather();
    setWeather(data);
    setIsLoaded(true);
  }, []);

  const isStorm = weather.mode === "storm";

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center overflow-hidden transition-all duration-1000 ${
        isStorm ? "hero-storm" : "hero-dark"
      }`}
    >
      <div className="absolute inset-0 section-pattern opacity-40" />
      
      {isStorm && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-0.5 bg-blue-300/20"
              style={{
                left: `${15 + i * 15}%`,
                top: 0,
                height: `${40 + i * 10}%`,
                transformOrigin: "top",
              }}
              animate={{
                opacity: [0, 0.6, 0],
                scaleY: [0, 1, 0],
              }}
              transition={{
                duration: 0.15,
                repeat: Infinity,
                repeatDelay: 3 + i * 1.5,
                delay: i * 0.7,
              }}
            />
          ))}
        </div>
      )}

      <div className="absolute top-0 right-0 w-[600px] h-[600px] opacity-10 pointer-events-none">
        <div
          className={`w-full h-full rounded-full blur-3xl transition-colors duration-1000 ${
            isStorm ? "bg-blue-500" : "bg-[#B87333]"
          }`}
        />
      </div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-5 pointer-events-none">
        <div className="w-full h-full rounded-full bg-[#B87333] blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#B87333]/30 text-sm"
          >
            {isStorm ? (
              <>
                <CloudRain className="w-4 h-4 text-blue-400" />
                <span className="text-blue-300 font-medium">Storm Alert — Emergency Response Available NOW</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4 text-[#B87333]" />
                <span className="text-[#B87333] font-medium">Serving Scottsdale & Greater Phoenix</span>
                {weather.temp && (
                  <span className="text-white/50 ml-1">• {weather.temp}°F Today</span>
                )}
              </>
            )}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6"
          >
            {isStorm ? (
              <>
                <span className="text-blue-300">Emergency Leak</span>
                <br />
                Support —{" "}
                <span style={{ color: "#B87333" }}>24/7</span>
                <br />
                Storm Response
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

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-white/65 max-w-2xl mb-10 leading-relaxed"
          >
            {isStorm
              ? "Monsoon damage doesn't wait. Our emergency crews are on standby across Scottsdale — tarping, leak sealing, and full damage assessment available within hours."
              : "Luxury Tile, SPF Foam, and Metal restorations for elite homeowners. $0 Down Financing available on all projects."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => scrollTo("contact")}
              className="btn-copper px-8 py-4 text-base font-bold gap-3 text-lg"
            >
              {isStorm ? (
                <>
                  <Phone className="w-5 h-5" />
                  Call Emergency Line Now
                </>
              ) : (
                <>
                  Get 72-Hour Rapid Repair
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
            <button
              onClick={() => scrollTo("calculator")}
              className="btn-outline-copper px-8 py-4 text-base font-semibold"
            >
              Calculate Financing
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isLoaded ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-6"
          >
            {[
              { icon: Shield, text: "Licensed AZROC #123456" },
              { icon: null, text: "$0 Down Financing" },
              { icon: null, text: "72-Hour Response Guarantee" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 text-white/50 text-sm">
                {item.icon ? (
                  <item.icon className="w-4 h-4 text-[#B87333]" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B87333] inline-block" />
                )}
                <span>{item.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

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
