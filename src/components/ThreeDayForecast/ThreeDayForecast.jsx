import { memo } from "react";
import { getDayName } from "../../utils/helperFunctions";

const ThreeDayForecast = memo(function ThreeDayForecast({
  data = [],
  className = "",
}) {
  return (
    <section
      className={`rounded-lg border border-gray-200 bg-white shadow-sm dark:bg-slate-900/60 dark:border-white/10 dark:text-slate-100 ${className}`}
      aria-label="7-day weather forecast"
    >
      <h2 className="p-6 text-2xl font-bold dark:text-white">
        {data.length}-Day Forecast
      </h2>

      <div className="space-y-4 px-6 pb-6">
        {data.map((currentDay) => (
          <article
            key={currentDay?.date_epoch}
            className="flex items-center justify-between"
            aria-labelledby={`forecast-${getDayName(currentDay.date)}`}
          >
            {/* Day */}
            <p
              id={`forecast-${getDayName(currentDay.date)}`}
              className="w-1/4 text-lg font-medium dark:text-white"
            >
              {getDayName(currentDay.date)}
            </p>

            {/* Icon + description */}
            <div className="w-1/3 grid grid-cols-2 justify-center items-center">
              <img
                src={`https:${currentDay?.day?.condition?.icon}`}
                alt={currentDay?.day?.condition?.text}
              />
              <p className="text-gray-600 dark:text-slate-300">
                {currentDay?.day?.condition?.text}
              </p>
            </div>

            {/* Temperatures */}
            <p className="w-1/6 text-center dark:text-slate-200">
              {currentDay?.day?.maxtemp_c}&deg; / {currentDay?.day?.mintemp_c}
              &deg;
            </p>

            {/* Precipitation */}
            <div className="w-1/6 grid grid-cols-2 justify-center items-center">
              <span className="material-symbols-outlined text-blue-500 dark:text-[#13a4ec]">
                water_drop
              </span>
              <p className="text-gray-600 dark:text-slate-300">
                {currentDay?.day?.daily_chance_of_rain}%
              </p>
            </div>
          </article>
        ))}
        {data.map(({ day, icon, desc, hi, lo, rain }) => {
          <article
            key={day}
            className="flex items-center justify-between"
            aria-labelledby={`forecast-${day}`}
          >
            {/* Day */}
            <p
              id={`forecast-${day}`}
              className="w-1/4 text-lg font-medium dark:text-white"
            >
              {day}
            </p>

            {/* Icon + description */}
            <div className="w-1/6 grid grid-cols-2 justify-center items-center">
              <span className="material-symbols-outlined text-3xl">{icon}</span>
              <p className="text-gray-600 dark:text-slate-300">{desc}</p>
            </div>

            {/* Temperatures */}
            <p className="w-1/6 text-center dark:text-slate-200">
              {hi}&deg; / {lo}&deg;
            </p>

            {/* Precipitation */}
            <div className="w-1/6 grid grid-cols-2 justify-center items-center">
              <span className="material-symbols-outlined text-blue-500 dark:text-[#13a4ec]">
                water_drop
              </span>
              <p className="text-gray-600 dark:text-slate-300">{rain}%</p>
            </div>
          </article>;
        })}
      </div>
    </section>
  );
});

export default ThreeDayForecast;
