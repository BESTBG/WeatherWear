import { memo, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth, useClerk } from "@clerk/clerk-react";
import HeroImage from "../../assets/heroImage.webp";

const HeroSection = memo(function HeroSection({ className = "" }) {
  const navigate = useNavigate();
  const { isSignedIn } = useAuth();
  const { buildSignInUrl } = useClerk();

  useEffect(() => {
    isSignedIn ? navigate("/weather") : null;
  }, [navigate]);

  return (
    <section
      className={`flex flex-1 justify-center items-center px-4 sm:px-6 lg:px-8 py-16 dark:bg-[#101c22] ${className}`}
      role="main"
      aria-label="Hero section"
    >
      <div className="w-full max-w-5xl mx-auto">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl dark:shadow-[0_14px_40px_-6px_rgba(0,0,0,0.65)] dark:ring-1 dark:ring-white/10">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${HeroImage})`,
            }}
            role="img"
            aria-label="Weather and clothing background"
          />
          <div className="absolute inset-0 bg-black/50 dark:bg-black/60" />
          <div className="relative flex flex-col items-center justify-center min-h-[520px] p-8 text-center text-white dark:text-slate-100">
            <div className="max-w-2xl">
              <h1
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tighter dark:text-white dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
                aria-label="Know the weather, dress perfectly"
              >
                Know the weather. Dress perfectly.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-200 dark:text-slate-300 max-w-xl mx-auto">
                Get personalized outfit recommendations based on your local
                weather. Never be caught off guard again.
              </p>
              <Link
                to={buildSignInUrl()}
                className="mt-8 inline-flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-primary text-white text-base font-bold tracking-wide transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary dark:bg-[#13a4ec] dark:hover:brightness-110 dark:shadow-[0_10px_28px_rgba(19,164,236,0.25)] dark:focus:ring-white dark:focus:ring-offset-2 dark:focus:ring-offset-[#101c22]"
                aria-label={
                  isSignedIn
                    ? "Get my outfit recommendations"
                    : "Sign in to get outfit recommendations"
                }
                type="button"
              >
                <span className="truncate">Get My Outfit</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default HeroSection;
