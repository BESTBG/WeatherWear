import { memo, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth, useUser } from "@clerk/clerk-react";
import {
  useForecastWeatherQuery,
  useRecommendBusinessQuery,
  useRecommendCasualQuery,
  useRecommendEveningQuery,
} from "../../features/api/api";
import { BackHome, ErrorState, Loading } from "../../components";
import NotFoundPage from "../NotFound/NotFound"
import {
  cacheRecommendation,
  selectLocation,
  selectWeather,
} from "../../features/weather/weatherContextSlice";
import { useDispatch, useSelector } from "react-redux";
import useResolveCity from "../../hooks/useResolveCity";
import { CITY_NAME, ONE_HOUR_SECONDS } from "../../utils/constants";
import useRequireAuth from "../../hooks/useRequireAuth";

const Badge = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-borderColor bg-white px-3 py-1 text-xs font-medium text-textPrimary dark:bg-slate-900/60 dark:border-white/10 dark:text-slate-100">
    {children}
  </span>
);

const ListItem = ({ children, icon = "check_circle" }) => (
  <li className="flex items-start gap-2">
    <span className="material-symbols-outlined mt-0.5 text-primary dark:text-[#13a4ec]">
      {icon}
    </span>
    <span className="text-textPrimary dark:text-slate-300">{children}</span>
  </li>
);

const SectionBlock = ({ title, children }) => (
  <div>
    <h4 className="mb-2 border-b border-borderColor pb-2 text-sm font-semibold text-textPrimary dark:text-white dark:border-white/10">
      {title}
    </h4>
    {children}
  </div>
);

const OutfitCard = ({ outfit, index }) => {
  const cardId = `business-outfit-${index}`;
  return (
    <article
      aria-labelledby={cardId}
      className="group/card rounded-2xl border border-borderColor bg-card-background p-6 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-2xl focus-within:shadow-2xl dark:bg-slate-900/60 dark:border-white/50 dark:text-slate-100"
    >
      <header className="mb-3">
        <h3
          id={cardId}
          className="text-xl font-bold text-textPrimary dark:text-white"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          {outfit.title}
        </h3>
        {outfit.rationale && (
          <p className="mt-1 text-sm text-textSecondary dark:text-slate-300">
            {outfit.rationale}
          </p>
        )}
      </header>

      <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
        <SectionBlock title="Items">
          <ul className="space-y-2">
            {outfit.items?.map((it, i) => (
              <ListItem key={i}>{it}</ListItem>
            ))}
          </ul>
        </SectionBlock>

        <SectionBlock title="Footwear">
          <ul className="space-y-2">
            {outfit.footwear?.map((it, i) => (
              <ListItem key={i} icon="directions_walk">
                {it}
              </ListItem>
            ))}
          </ul>
        </SectionBlock>

        <SectionBlock title="Accessories">
          <ul className="space-y-2">
            {outfit.accessories?.map((it, i) => (
              <ListItem key={i} icon="watch">
                {it}
              </ListItem>
            ))}
          </ul>
        </SectionBlock>

        <div className="grid grid-cols-1 gap-6">
          <SectionBlock title="Colors">
            <div className="flex flex-wrap gap-2">
              {outfit.colors?.map((c, i) => (
                <Badge key={i}>{c}</Badge>
              ))}
            </div>
          </SectionBlock>

          <SectionBlock title="Materials">
            <div className="flex flex-wrap gap-2">
              {outfit.materials?.map((m, i) => (
                <Badge key={i}>{m}</Badge>
              ))}
            </div>
          </SectionBlock>
        </div>
      </div>

      {outfit.tips?.length ? (
        <SectionBlock title="Tips">
          <ul className="mt-2 space-y-2">
            {outfit.tips.map((tip, i) => (
              <ListItem key={i} icon="tips_and_updates">
                {tip}
              </ListItem>
            ))}
          </ul>
        </SectionBlock>
      ) : null}
    </article>
  );
};

const hookMap = {
  "casual-day-out": useRecommendCasualQuery,
  "business-casual": useRecommendBusinessQuery,
  "evening-attire": useRecommendEveningQuery,
};

const categoryMap = {
  "casual-day-out": "casual",
  "business-casual": "business",
  "evening-attire": "evening",
};

const OutfitTypePage = memo(function OutfitTypePage({ className = "" }) {
  useRequireAuth();
  const [isvalidURLParam, setIsValidURLParam] = useState(true);
  const dispatch = useDispatch();
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();

  const weather = useSelector(selectWeather);
  const location = useSelector(selectLocation);

  const gender = user?.unsafeMetadata?.gender || "unspecified";

  const [showModal, setShowModal] = useState(false);

  const { outfitType } = useParams();
  
  useEffect(() => {
    if (!Object.keys(categoryMap).includes(outfitType)) {
      setIsValidURLParam(false);
    }
  }, [outfitType]);

  const queryHook = hookMap[outfitType] || useRecommendCasualQuery; // safe default [casual]

  const city = useMemo(
    () => location?.city || sessionStorage.getItem(CITY_NAME) || null,
    [location]
  );

  const { isIPError, isIPLoading } = useResolveCity({
    isLoaded,
    isSignedIn,
    city,
  });

  const {
    data: forecastData,
    isLoading: isWeatherLoading,
    isFetching: isWeatherFetching,
    isError: isWeatherError,
    error: weatherError,
    refetch: refetchWeather,
  } = useForecastWeatherQuery(city, {
    skip: !isLoaded || !isSignedIn || !city || !isvalidURLParam,
    refetchOnMountOrArgChange: ONE_HOUR_SECONDS,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });

  const tempC = useMemo(() => {
    const t = forecastData?.current?.temp_c ?? weather?.current?.temp_c;
    return typeof t === "number" ? t : undefined;
  }, [forecastData, weather]);

  const localtime_epoch = useMemo(() => {
    return (
      forecastData?.location?.localtime_epoch ??
      weather?.location?.localtime_epoch ??
      Math.floor(Date.now() / 1000)
    );
  }, [forecastData, weather]);

  const likeClothes = useMemo(
    () =>
      Array.isArray(user?.unsafeMetadata?.likeClothes)
        ? user.unsafeMetadata.likeClothes
        : [],
    [user]
  );
  const dislikeClothes = useMemo(
    () =>
      Array.isArray(user?.unsafeMetadata?.dislikeClothes)
        ? user.unsafeMetadata.dislikeClothes
        : [],
    [user]
  );
  const likeColours = useMemo(
    () =>
      Array.isArray(user?.unsafeMetadata?.likeColors)
        ? user.unsafeMetadata.likeColors
        : [], // note: likeColors in metadata
    [user]
  );
  const dislikeColours = useMemo(
    () =>
      Array.isArray(user?.unsafeMetadata?.dislikeColours)
        ? user.unsafeMetadata.dislikeColours
        : [],
    [user]
  );

  const humidity = useMemo(() => {
    const h = forecastData?.current?.humidity ?? weather?.current?.humidity;
    return typeof h === "number" ? h : null;
  }, [forecastData, weather]);

  const precipitation = useMemo(() => {
    const p = forecastData?.current?.precip_mm ?? weather?.current?.precip_mm;
    return typeof p === "number" ? p : null;
  }, [forecastData, weather]);

  const wind = useMemo(() => {
    const w = forecastData?.current?.wind_kph ?? weather?.current?.wind_kph;
    return typeof w === "number" ? w : null;
  }, [forecastData, weather]);

  const body = useMemo(
    () => ({
      city,
      localtime_epoch,
      temperature_c: tempC,
      gender,
      likeClothes,
      dislikeClothes,
      likeColours,
      dislikeColours,
      humidity,
      precipitation,
      wind,
    }),
    [
      city,
      localtime_epoch,
      tempC,
      gender,
      likeClothes,
      dislikeClothes,
      likeColours,
      dislikeColours,
      humidity,
      precipitation,
      wind,
    ]
  );

  const {
    data: recommend,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = queryHook(body, {
    skip: !isLoaded || !isSignedIn || !city || tempC == null || !isvalidURLParam,
    refetchOnMountOrArgChange: ONE_HOUR_SECONDS,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });

  useEffect(() => {
    if (!recommend) return;
    const category = categoryMap[outfitType] || "casual";
    dispatch(
      cacheRecommendation({
        category,
        data: recommend,
        fetchedAt: Date.now(),
      })
    );
  }, [recommend, outfitType, dispatch]);

  useEffect(() => {
    if (
      isLoaded &&
      isSignedIn &&
      (!user?.unsafeMetadata || !user?.unsafeMetadata?.gender)
    ) {
      setShowModal(true);
    }
  }, [isLoaded, isSignedIn, user]);

  const waitingForWeather =
    !weather && !forecastData && (isWeatherLoading || isWeatherFetching);
  const waitingForOutfit = !recommend && (isLoading || isFetching);

  if(!isvalidURLParam) {
    return <NotFoundPage />
  }

  if (!isLoaded || isIPLoading || waitingForWeather || waitingForOutfit) {
    return (
      <Loading
        title={"Fetching the perfect outfit for you..."}
        description={
          "Please wait while we check the weather and find your style."
        }
      />
    );
  }

  if (isIPError || isError || isWeatherError) {
    return (
      <ErrorState
        onRetry={() => {
          refetchWeather();
          refetch();
        }}
      />
    );
  }

  return (
    <section
      className={`flex-1 px-4 py-12 sm:px-6 lg:px-8 dark:bg-[#101c22] dark:text-slate-100 ${className}`}
      aria-labelledby="business-outfits-heading"
    >
      {showModal ? <GenderGate /> : ""}
      <div className="mx-auto max-w-5xl">
        <BackHome />
        <header className="mb-8 text-center">
          <h2
            id="business-outfits-heading"
            className="text-3xl font-bold tracking-tight text-textPrimary capitalize dark:text-white"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            {categoryMap[outfitType]} Outfit Recommendations
          </h2>
          <p className="mt-2 text-textSecondary dark:text-slate-300">
            Polished, breathable looks aligned with today’s conditions.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6">
          {recommend?.outfits?.map((outfit, idx) => (
            <OutfitCard key={outfit.title + idx} outfit={outfit} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
});

export default OutfitTypePage;
