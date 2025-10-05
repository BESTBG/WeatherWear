import { memo } from "react";
import HeroSection from "../../components/HeroSection/HeroSection";

const LandingPage = memo(function LandingPage({ className = "" }) {
  return (
    <div
      className={`relative min-h-screen flex flex-col overflow-x-hidden dark:bg-[#101c22] dark:text-slate-100 ${className}`}
      role="application"
      aria-label="WeatherWear application"
    >
      <div className="flex-1 flex flex-col dark:bg-transparent">
        <HeroSection />
      </div>
    </div>
  );
});

export default LandingPage;
