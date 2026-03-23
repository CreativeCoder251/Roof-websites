import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import StatsCounter from "@/components/StatsCounter";
import ServiceGrid from "@/components/ServiceGrid";
import ProcessSection from "@/components/ProcessSection";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import Testimonials from "@/components/Testimonials";
import FinancingCalculator from "@/components/FinancingCalculator";
import FAQ from "@/components/FAQ";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";
import { Phone } from "lucide-react";

const queryClient = new QueryClient();

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#1A1A1B] text-[#EDE8E0] overflow-x-hidden pb-14 md:pb-0">
      <Navbar />
      <Hero />
      <TrustBar />
      <StatsCounter />
      <ServiceGrid />
      <ProcessSection />
      <BeforeAfterSlider />
      <Testimonials />
      <FinancingCalculator />
      <FAQ />
      <LeadForm />
      <Footer />

      {/* Mobile sticky call bar */}
      <a
        href="tel:+14805550100"
        className="md:hidden text-white font-bold text-base flex items-center justify-center gap-3"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 55,
          minHeight: "56px",
          padding: "0 20px",
          background: "linear-gradient(135deg, #B87333 0%, #c98440 100%)",
          boxShadow: "0 -4px 24px rgba(184,115,51,0.4)",
          letterSpacing: "0.02em",
        }}
      >
        <Phone className="w-5 h-5 flex-shrink-0" />
        <span>(480) 555-0100 — Tap to Call 24/7</span>
      </a>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LandingPage />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
