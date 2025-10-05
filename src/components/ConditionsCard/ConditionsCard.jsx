import { memo } from "react";

const ConditionsCard = memo(function ConditionsCard({ currentWeatherData }) {
  const items = [
    [
      "water_drop",
      "Humidity",
      `${currentWeatherData.humidity}%`,
      "text-blue-500",
    ],
    ["air", "Wind", `${currentWeatherData.wind_kph} kph W`, "text-gray-500"],
    [
      "compress",
      "Pressure",
      `${currentWeatherData.pressure_in} in`,
      "text-gray-500",
    ],
    [
      "grain",
      "Precipitation",
      `${currentWeatherData.precip_mm} mm`,
      "text-blue-400",
    ],
    ["cloud", "Cloud Cover", `${currentWeatherData.cloud}%`, "text-gray-400"],
    [
      "visibility",
      "Visibility",
      `${currentWeatherData.vis_km}km`,
      "text-gray-500",
    ],
    ["wb_sunny", "UV Index", `${currentWeatherData.uv}`, "text-yellow-500"],
  ];

  return (
    <article className="md:col-span-2 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:bg-slate-900/60 dark:border-white/10 dark:text-slate-100">
      <h2 className="mb-4 text-2xl font-bold dark:text-white">
        Current Conditions
      </h2>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
        {items.map(([icon, label, value, color]) => (
          <div key={label} className="flex items-start gap-3">
            <span
              className={`material-symbols-outlined mt-1 text-3xl ${color} dark:opacity-90`}
            >
              {icon}
            </span>
            <div>
              <p className="font-medium text-gray-500 dark:text-slate-300">
                {label}
              </p>
              <p className="text-2xl font-bold dark:text-white">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
});

export default ConditionsCard;
