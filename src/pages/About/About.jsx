import { memo } from "react";
import { BackHome, MissionCard, FeatureCard } from "../../components";

const About = memo(function About({ className = "" }) {
  return (
    <section
      className={`flex-1 px-6 sm:px-12 lg:px-40 py-16 dark:bg-[#101c22] dark:text-slate-100 ${className}`}
      role="main"
      aria-label="About WeatherWear"
    >
      <div className="mx-auto max-w-4xl">
        <BackHome />

        {/* Hero Section (kept) */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold tracking-tighter text-slate-900 mb-4 dark:text-white">
            About WeatherWear
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto dark:text-slate-300">
            WeatherWear is your personal weather‑informed style advisor. It
            leverages AI and IP geo‑location to provide tailored outfit
            suggestions based on local conditions—helping deliver comfort and
            style, whatever the forecast.
          </p>
        </div>

        {/* Features Section (kept) */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-8 text-center dark:text-white">
            Our Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon="styler"
              title="Personalized Outfits"
              description="Get outfit recommendations tailored to your local weather conditions."
            />
            <FeatureCard
              icon="location_on"
              title="IP Geo-location"
              description="We use IP geo-location to automatically detect your location and provide accurate weather data."
            />
            <FeatureCard
              icon="smart_toy"
              title="AI-Powered"
              description="AI analyzes weather signals and fashion patterns to suggest practical, stylish combinations."
            />
          </div>
        </div>

        {/* Project Overview */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-6 dark:text-white">
            Project Overview
          </h2>
          <div className="space-y-5 text-slate-700 dark:text-slate-300">
            <p>
              Objective: Help people decide what to wear using real‑time weather
              and lightweight preferences, reducing choice friction and ensuring
              comfort throughout the day.
            </p>
            <p>
              Scope: MVP supports geo‑detection, weather fetch, AI‑generated
              outfits for casual, business, and evening categories, and basic
              preferences (gender, liked/disliked clothes and colours).
            </p>
            <p>
              Target Audience: Everyday users who want quick, reliable outfit
              ideas tailored to their local conditions and personal taste.
            </p>
          </div>
        </div>

        {/* Your Role */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-6 dark:text-white">
            Your Role
          </h2>
          <div className="space-y-5 text-slate-700 dark:text-slate-300">
            <p>
              Responsibilities: Full‑stack development (React + Tailwind UI,
              route protection with Clerk, Redux state, FastAPI services), API
              integration (Free Weather API), AI prompting/pipelining, and
              deployment‑ready configs.
            </p>
            <p>
              Collaboration: Solo project with feedback loops from peers;
              integrated structured prompts and schema validation based on
              review cycles.
            </p>
          </div>
        </div>

        {/* Technologies Used */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-6 dark:text-white">
            Technologies Used
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-slate-700 dark:text-slate-300">
            <div className="rounded-lg border border-gray-200 p-5 dark:border-white/10">
              <h3 className="text-xl font-semibold mb-2 dark:text-white">
                Tools & Frameworks
              </h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>React + Vite, React Router, Tailwind CSS</li>
                <li>Clerk (Auth), Redux Toolkit + RTK Query</li>
                <li>FastAPI (Python), httpx</li>
                <li>Leaflet (maps), OpenStreetMap tiles</li>
              </ul>
            </div>
            <div className="rounded-lg border border-gray-200 p-5 dark:border-white/10">
              <h3 className="text-xl font-semibold mb-2 dark:text-white">
                Rationale
              </h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Vite + React for fast DX and modular UI.</li>
                <li>
                  Clerk for secure, dev‑friendly auth and metadata storage.
                </li>
                <li>RTK Query for normalized caching and lifecycle refetch.</li>
                <li>
                  FastAPI for typed, performant endpoints and schema
                  enforcement.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Challenges & Solutions */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-6 dark:text-white">
            Challenges & Solutions
          </h2>
          <div className="space-y-6">
            {[{
              title: "Cross‑Origin & Mobile Testing",
              text: "Issue: CORS preflight failures. Solution: Correct CORSMiddleware order, explicit Origins, and bypassing auth for OPTIONS."
            }, {
              title: "Component boundaries",
              text: "Issue: Setting state in render and undefined inputs caused loops. Solution: move setters to effects, guard queries with skip, hydrate Redux on reload, and cache results per category."
            }, {
              title: "Structured AI Outputs",
              text: "Issue: Large pages coupled UI with data orchestration, complicating tests. Solution: Split into presentational and container components; push fetch/config into hooks; keep components declarative."
            }].map((ch, idx) => (
              <div key={idx} className="rounded-lg border border-gray-200 p-5 dark:border-white/10">
              <h3 className="text-lg font-semibold mb-1 dark:text-white">
                {ch.title}
              </h3>
              <p className="text-slate-700 dark:text-slate-300">
                {ch.text}
              </p>
            </div>
            ))}
          </div>
        </div>

        {/* Outcome & Impact */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-6 dark:text-white">
            Outcome & Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-lg border border-gray-200 p-5 dark:border-white/10">
              <p className="text-4xl font-bold text-slate-900 dark:text-white">
                ~1s
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                Cold page TTFB with cached weather
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 p-5 dark:border-white/10">
              <p className="text-4xl font-bold text-slate-900 dark:text-white">
                3 modes
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                Casual, Business, Evening recommendations
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 p-5 dark:border-white/10">
              <p className="text-4xl font-bold text-slate-900 dark:text-white">
                Zero 5xx
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                Under normal usage in dev testing
              </p>
            </div>
          </div>
          <p className="mt-5 text-slate-700 dark:text-slate-300">
            Feedback: Test users described the recommendations as “practical and
            on‑point,” especially when humidity and wind were considered.
          </p>
        </div>

        {/* Mission Section (kept) */}
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-6 dark:text-white">
            Our Mission
          </h2>
          <div className="space-y-8 text-lg text-slate-600 max-w-3xl mx-auto text-left dark:text-slate-300">
            <MissionCard
              icon="favorite"
              title="Our Core Values"
              description="We believe in the harmony of style and comfort. Our core philosophy is that you should never have to sacrifice one for the other. WeatherWear is built on practicality, personalization, and proactive planning so you step out confident and prepared."
            />
            <MissionCard
              icon="lightbulb"
              title="Our Unique Proposition"
              description="We fuse real‑time meteorological data with evolving fashion signals. Instead of generic advice, we suggest specific, cohesive looks—right layers, breathable materials, and complementary items."
            />
            <MissionCard
              icon="visibility"
              title="Our Vision"
              description="We aim to become a daily planning companion—expanding beyond attire to activity‑aware guidance and calendar context, so plans and outfits align with the day."
            />
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-3 dark:text-white">
            Get in Touch
          </h2>
          <p className="text-slate-700 mb-5 dark:text-slate-300">
            Interested in the build, prompts, or architecture? Explore the app
            and reach out for a demo or collaboration.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-white font-semibold hover:opacity-90"
            aria-label="Contact"
          >
            <span className="material-symbols-outlined text-base">send</span>
            Contact
          </a>
        </div>
      </div>
    </section>
  );
});

export default About;
