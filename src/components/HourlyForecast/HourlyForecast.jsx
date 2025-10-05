import { memo, useMemo } from "react";
import { buildHourlyDisplay } from "../../utils/helperFunctions";

const HourlyForecast = memo(function HourlyForecast({ day, localtime_epoch }) {
  const hours = useMemo(
    () => buildHourlyDisplay(day?.hour ?? [], Number(localtime_epoch)),
    [day, localtime_epoch]
  );

  return (
    <article className="mb-8 rounded-lg border border-gray-200 scroll-p-0 bg-white p-6 shadow-sm dark:bg-slate-900/60 dark:border-white/10 dark:text-slate-100">
      <h2 className="mb-4 text-2xl font-bold dark:text-white">
        Hourly Forecast (24 Hours)
      </h2>

      <div className="flex gap-6 overflow-x-auto pb-4">
        {hours.map(([time, icon, color, temp]) => (
          <div
            key={time}
            className="min-w-[6rem] text-center flex flex-col items-center gap-2"
          >
            <p className="font-medium text-gray-600 dark:text-slate-300">
              {time}
            </p>
            <span
              className={`material-symbols-outlined text-4xl ${color} dark:opacity-90`}
            >
              {icon}
            </span>
            <p className="text-lg font-bold dark:text-white">{temp}</p>
          </div>
        ))}
      </div>
    </article>
  );
});

export default HourlyForecast;
