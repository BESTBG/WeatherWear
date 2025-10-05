import { memo, useMemo } from "react";
import { computeAqiFromAirQuality } from "../../utils/helperFunctions";

const AqiCard = memo(function AqiCard({ airQuality }) {
  const { aqi, status, color } = useMemo(
    () => computeAqiFromAirQuality(airQuality),
    [airQuality]
  );

  return (
    <article className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:bg-slate-900/60 dark:border-white/10 dark:text-slate-100">
      <h2 className="mb-4 text-2xl font-bold dark:text-white">Air Quality</h2>
      <div className="flex items-center gap-4">
        <p className={`text-5xl font-bold ${color} dark:opacity-90`}>
          {aqi ?? "—"}
        </p>
        <div>
          <p className={`text-lg font-semibold ${color} dark:opacity-90`}>
            {status}
          </p>
          <p className="text-gray-500 dark:text-slate-300">AQI (US)</p>
        </div>
      </div>
      <p className="mt-4 text-gray-500 dark:text-slate-300">
        {status === "Good"
          ? "Air quality is considered satisfactory; air pollution poses little or no risk."
          : "Air quality guidance varies by category; sensitive groups should reduce exposure when AQI exceeds 100."}
      </p>
    </article>
  );
});

export default AqiCard;
