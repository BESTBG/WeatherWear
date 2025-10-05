import { memo, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import { CasualDayOut, BusinessCasual, EveningAttire } from "./importAssets";
import { ErrorState, GenderGate, Loading, OutfitCard } from "../../components";
import { CITY_NAME, ONE_HOUR_MS } from "../../utils/constants";
import { getDayName } from "../../utils/helperFunctions";
import { useDispatch, useSelector } from "react-redux";
import {
  selectLocation,
  updateWeatherForecast,
} from "../../features/weather/weatherContextSlice";
import { useForecastWeatherQuery } from "../../features/api/api";
import useResolveCity from "../../hooks/useResolveCity";
import useRequireAuth from "../../hooks/useRequireAuth";

const WeatherMainContent = memo(function WeatherContent({ className = "" }) {
  useRequireAuth();

  const { isSignedIn, isLoaded } = useAuth();
  const location = useSelector(selectLocation);
  const dispatch = useDispatch();

  const city = useMemo(() => {
    return location?.city || sessionStorage.getItem(CITY_NAME) || null;
  }, [location]);

  const { isIPError, isIPLoading } = useResolveCity(isLoaded, isSignedIn, city);

  const {
    data: weather,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useForecastWeatherQuery(city, {
    skip: !isLoaded || !isSignedIn || !city,
    pollingInterval: ONE_HOUR_MS,
    skipPollingIfUnfocused: true,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });

  useEffect(() => {
    dispatch(updateWeatherForecast(weather));
  }, [weather]);

  if (!isLoaded || (!weather && (isLoading || isFetching)) || isIPLoading) {
    return (
      <Loading
        title={"Fetching weather forecast"}
        description={
          "If this takes a while, you can retry. Thanks for your patience."
        }
      />
    );
  }

  if (isIPError || isError) {
    return <ErrorState onRetry={() => refetch()} />;
  }

  const currentWeather = weather?.current;
  const forecast = weather?.forecast?.forecastday;

  return (
    <section
      className={`flex-1 container mx-auto px-6 py-12 dark:bg-[#101c22] dark:text-slate-100 ${className}`}
      role="main"
      aria-label="Weather overview and outfit recommendations"
      style={{ fontFamily: '"Noto Sans", "Space Grotesk", sans-serif' }}
    >
      {/* Weather summary card */}
      <GenderGate />
      <div className="mx-auto max-w-5xl rounded-2xl bg-card-background shadow-lg overflow-hidden transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl dark:bg-slate-900/60 dark:border dark:border-white/10">
        <Link to={"/weather"}>
          <div className="p-6 sm:p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
              {/* Left: Location + temps */}
              <div className="flex-grow">
                <p className="text-xl font-medium text-textSecondary dark:text-slate-300">
                  {weather?.location?.name} , {weather?.location?.country}
                </p>

                <div className="mt-2 flex items-end gap-4">
                  <p
                    className="text-7xl font-bold tracking-tighter text-textPrimary dark:text-white"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {currentWeather?.temp_c}°C
                  </p>
                  <p className="text-4xl font-medium text-textSecondary dark:text-slate-300">
                    / {currentWeather?.temp_f}°F
                  </p>
                </div>

                <p className="mt-2 text-lg text-textSecondary dark:text-slate-300">
                  Feels like {currentWeather?.feelslike_c}°C /{" "}
                  {currentWeather?.feelslike_f}°F
                </p>
              </div>

              {/* Right: Condition icon + label + metrics */}
              <div className="flex flex-col items-start md:items-end text-right">
                <div className="flex items-center gap-3">
                  <img
                    alt="Partly cloudy"
                    className="h-16 w-16"
                    src={`https:${currentWeather?.condition?.icon}`}
                  />
                  <p
                    className="text-2xl font-bold text-textPrimary dark:text-white"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {currentWeather?.condition?.text}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-x-6 gap-y-3 text-left md:text-right">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-2xl text-primary dark:text-[#13a4ec]">
                      water_drop
                    </span>
                    <div>
                      <p className="text-sm font-bold text-textPrimary dark:text-white">
                        Humidity
                      </p>
                      <p className="text-sm text-textSecondary dark:text-slate-300">
                        {currentWeather?.humidity}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-2xl text-primary dark:text-[#13a4ec]">
                      air
                    </span>
                    <div>
                      <p className="text-sm font-bold text-textPrimary dark:text-white">
                        Wind
                      </p>
                      <p className="text-sm text-textSecondary dark:text-slate-300">
                        {currentWeather?.wind_kph} kph W
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-2xl text-primary dark:text-[#13a4ec]">
                      umbrella
                    </span>
                    <div>
                      <p className="text-sm font-bold text-textPrimary dark:text-white">
                        Precipitation
                      </p>
                      <p className="text-sm text-textSecondary dark:text-slate-300">
                        {currentWeather?.precip_in} mm
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* End right */}
            </div>
          </div>

          {/* Daily Forecast */}
          <div className="border-t border-borderColor bg-gray-50 px-6 py-4 sm:px-8 dark:bg-slate-900/40 dark:border-white/10">
            <h3
              className="mb-4 text-lg font-bold text-textPrimary dark:text-white"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Daily Forecast
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {forecast.map((forecastData, index) => (
                <ForecastCard
                  key={forecastData.date_epoch}
                  day={getDayName(forecastData.date)}
                  alt={forecastData.day.condition.text}
                  temp={`${forecastData.day.avgtemp_c}° / ${forecastData.day.avgtemp_f}°`}
                  src={`https:${forecastData.day.condition.icon}`}
                />
              ))}
            </div>
          </div>
        </Link>
      </div>

      {/* Outfit Recommendations */}
      <div className="mt-12">
        <h2
          id="outfit-heading"
          className="text-3xl font-bold text-center text-textPrimary mb-8 dark:text-white"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          Outfit Recommendations
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Casual Day Out",
              description:
                "Perfect for a relaxed day exploring the city or meeting friends for coffee.",
              imageUrl: CasualDayOut,
              href: "/weather/casual-day-out",
            },
            {
              title: "Business Casual",
              description:
                "Suitable for a casual office environment or a business meeting.",
              imageUrl: BusinessCasual,
              href: "/weather/business-casual",
            },
            {
              title: "Evening Attire",
              description: "Ideal for a dinner date or an evening event.",
              imageUrl: EveningAttire,
              href: "/weather/evening-attire",
            },
          ].map((card) => (
            <Link to={card.href} key={card.title}>
              <OutfitCard
                title={card.title}
                description={card.description}
                imageUrl={card.imageUrl}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
});

function ForecastCard({ day, alt, temp, src }) {
  return (
    <div className="flex flex-col items-center rounded-lg p-3 transition-colors dark:bg-slate-900/60 dark:hover:bg-slate-900/70 dark:border dark:border-white/10 dark:text-slate-100 dark:shadow-[0_10px_28px_-6px_rgba(0,0,0,0.5)]">
      <p className="font-bold text-textPrimary dark:text-white">{day}</p>
      <img alt={alt} className="my-1 h-12 w-12" src={src} />
      <p className="text-sm font-medium text-textPrimary dark:text-slate-300">
        {temp}
      </p>
    </div>
  );
}

export default WeatherMainContent;
