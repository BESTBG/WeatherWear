import { memo, useEffect, useMemo } from "react";
import {
  AqiCard,
  BackHome,
  ConditionsCard,
  HourlyForecast,
  Loading,
  MapCard,
  ThreeDayForecast,
} from "../../components/index";
import { CITY_NAME, ONE_HOUR_MS } from "../../utils/constants";
import { useAuth } from "@clerk/clerk-react";
import useResolveCity from "../../hooks/useResolveCity";
import { useForecastWeatherQuery } from "../../features/api/api";
import { useDispatch } from "react-redux";
import { updateWeatherForecast } from "../../features/weather/weatherContextSlice";
import useRequireAuth from "../../hooks/useRequireAuth";

const WeatherPage = memo(function WeatherPage({ className = "" }) {
  
  useRequireAuth();
  const { isSignedIn, isLoaded } = useAuth();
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
        title={"Checking the forecast…"}
        description={
          "Retrieving up-to-the-minute weather data for your location."
        }
      />
    );
  }

  if (isIPError || isError) {
    return <ErrorState onRetry={() => refetch()} />;
  }

  const currentWeather = weather?.current;

  return (
    <main
      className={`flex-1 bg-gray-100 px-4 py-8 sm:px-6 lg:px-8 text-gray-900 dark:bg-[#101c22] dark:text-slate-100 ${className}`}
      role="main"
      aria-label="Weather information"
    >
      <div className="mx-auto max-w-7xl">
        <BackHome />

        <section className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:bg-slate-900/60 dark:border-white/10">
          <header className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight dark:text-white">
                {weather?.location?.name}
              </h1>
              <p className="text-lg text-gray-500 dark:text-slate-300">
                {currentWeather?.condition?.text}
              </p>
            </div>

            <div className="text-right">
              <p className="text-7xl font-bold dark:text-white">
                {currentWeather?.temp_c}&deg;C
              </p>
              <p className="text-lg text-gray-500 dark:text-slate-300">
                Feels like {currentWeather?.feelslike_c}&deg;C
              </p>
            </div>
          </header>
        </section>

        <section className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <ConditionsCard currentWeatherData={weather?.current} />
          <AqiCard airQuality={weather?.current?.air_quality} />
        </section>

        <HourlyForecast
          day={weather?.forecast?.forecastday[0]}
          localtime_epoch={weather?.location?.localtime_epoch}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ThreeDayForecast data={weather?.forecast?.forecastday} />
          <MapCard />
        </div>
      </div>
    </main>
  );
});

export default WeatherPage;
